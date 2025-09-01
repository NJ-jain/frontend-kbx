import mongoose from 'mongoose';
import { Question } from '../models/Question.js';
import { ApiResponse, ApiError } from '../utils/ApiResponse.js';
import { createQuestionSchema, updateQuestionSchema, listQuerySchema } from '../validators/question.validator.js';
import { inMemoryDB } from '../config/db.js';

// Check if MongoDB is connected
const isMongoConnected = () => {
    return mongoose.connection.readyState === 1;
};

export const createQuestion = async (req, res) => {
    const { error, value } = createQuestionSchema.validate(req.body, { abortEarly: false });
    if (error) throw new ApiError(400, error.details.map(d => d.message).join(', '));

    if (isMongoConnected()) {
        const q = await Question.create(value);
        res.status(201).json(new ApiResponse({ message: 'Question created', data: q.toPublic() }));
    } else {
        // In-memory storage
        const newQuestion = {
            _id: Date.now().toString(),
            ...value,
            createdAt: new Date(),
            updatedAt: new Date(),
            deletedAt: null
        };
        inMemoryDB.questions.push(newQuestion);
        res.status(201).json(new ApiResponse({ message: 'Question created (in-memory)', data: newQuestion }));
    }
};

export const getQuestion = async (req, res) => {
    if (isMongoConnected()) {
        const q = await Question.findOne({ _id: req.params.id, deletedAt: null });
        if (!q) throw new ApiError(404, 'Question not found');
        res.json(new ApiResponse({ data: q.toPublic() }));
    } else {
        // In-memory storage
        const q = inMemoryDB.questions.find(question => question._id === req.params.id && !question.deletedAt);
        if (!q) throw new ApiError(404, 'Question not found');
        res.json(new ApiResponse({ data: q }));
    }
};

export const listQuestions = async (req, res) => {
    const { error, value } = listQuerySchema.validate(req.query, { abortEarly: false });
    if (error) throw new ApiError(400, error.details.map(d => d.message).join(', '));
    const { q, category, difficulty, targetAudience, isActive, page, limit, sort, order } = value;

    if (isMongoConnected()) {
        const filter = { deletedAt: null };
        if (category) filter.category = category;
        if (difficulty) filter.difficulty = difficulty;
        if (targetAudience) filter.targetAudience = targetAudience;
        if (typeof isActive === 'boolean') filter.isActive = isActive;
        if (q) filter.questionText = { $regex: q, $options: 'i' };

        const skip = (page - 1) * limit;
        const sortObj = { [sort]: order === 'asc' ? 1 : -1 };

        const [items, total] = await Promise.all([
            Question.find(filter).sort(sortObj).skip(skip).limit(limit),
            Question.countDocuments(filter)
        ]);

        res.json(new ApiResponse({
            data: items.map(i => i.toPublic()),
            meta: { page, limit, total, pages: Math.ceil(total / limit) }
        }));
    } else {
        // In-memory storage
        let filteredQuestions = inMemoryDB.questions.filter(q => !q.deletedAt);
        
        if (category) filteredQuestions = filteredQuestions.filter(q => q.category === category);
        if (difficulty) filteredQuestions = filteredQuestions.filter(q => q.difficulty === difficulty);
        if (targetAudience) filteredQuestions = filteredQuestions.filter(q => q.targetAudience === targetAudience);
        if (typeof isActive === 'boolean') filteredQuestions = filteredQuestions.filter(q => q.isActive === isActive);
        if (q) filteredQuestions = filteredQuestions.filter(question => 
            question.questionText.toLowerCase().includes(q.toLowerCase())
        );

        // Sort
        filteredQuestions.sort((a, b) => {
            const aVal = a[sort];
            const bVal = b[sort];
            if (order === 'asc') {
                return aVal > bVal ? 1 : -1;
            } else {
                return aVal < bVal ? 1 : -1;
            }
        });

        const total = filteredQuestions.length;
        const skip = (page - 1) * limit;
        const items = filteredQuestions.slice(skip, skip + limit);

        res.json(new ApiResponse({
            data: items,
            meta: { page, limit, total, pages: Math.ceil(total / limit) }
        }));
    }
};

export const updateQuestion = async (req, res) => {
    const { error, value } = updateQuestionSchema.validate(req.body, { abortEarly: false });
    if (error) throw new ApiError(400, error.details.map(d => d.message).join(', '));

    if (isMongoConnected()) {
        const q = await Question.findOne({ _id: req.params.id, deletedAt: null });
        if (!q) throw new ApiError(404, 'Question not found');

        if (value.options) {
            const labels = value.options.map(o => o.label);
            if (new Set(labels).size !== 4) throw new ApiError(400, 'Option labels must be unique (A, B, C, D).');
        }

        Object.assign(q, value);
        await q.save();
        res.json(new ApiResponse({ message: 'Question updated', data: q.toPublic() }));
    } else {
        // In-memory storage
        const questionIndex = inMemoryDB.questions.findIndex(q => q._id === req.params.id && !q.deletedAt);
        if (questionIndex === -1) throw new ApiError(404, 'Question not found');

        if (value.options) {
            const labels = value.options.map(o => o.label);
            if (new Set(labels).size !== 4) throw new ApiError(400, 'Option labels must be unique (A, B, C, D).');
        }

        inMemoryDB.questions[questionIndex] = {
            ...inMemoryDB.questions[questionIndex],
            ...value,
            updatedAt: new Date()
        };

        res.json(new ApiResponse({ message: 'Question updated (in-memory)', data: inMemoryDB.questions[questionIndex] }));
    }
};

export const softDeleteQuestion = async (req, res) => {
    if (isMongoConnected()) {
        const q = await Question.findOne({ _id: req.params.id, deletedAt: null });
        if (!q) throw new ApiError(404, 'Question not found');
        q.deletedAt = new Date();
        await q.save();
        res.json(new ApiResponse({ message: 'Question deleted (soft)' }));
    } else {
        // In-memory storage
        const questionIndex = inMemoryDB.questions.findIndex(q => q._id === req.params.id && !q.deletedAt);
        if (questionIndex === -1) throw new ApiError(404, 'Question not found');
        
        inMemoryDB.questions[questionIndex].deletedAt = new Date();
        res.json(new ApiResponse({ message: 'Question deleted (soft, in-memory)' }));
    }
};

export const hardDeleteQuestion = async (req, res) => {
    if (isMongoConnected()) {
        const del = await Question.deleteOne({ _id: req.params.id });
        if (del.deletedCount === 0) throw new ApiError(404, 'Question not found');
        res.json(new ApiResponse({ message: 'Question permanently deleted' }));
    } else {
        // In-memory storage
        const questionIndex = inMemoryDB.questions.findIndex(q => q._id === req.params.id);
        if (questionIndex === -1) throw new ApiError(404, 'Question not found');
        
        inMemoryDB.questions.splice(questionIndex, 1);
        res.json(new ApiResponse({ message: 'Question permanently deleted (in-memory)' }));
    }
};