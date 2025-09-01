import Joi from 'joi';


const option = Joi.object({
label: Joi.string().valid('A', 'B', 'C', 'D').required(),
text: Joi.string().trim().min(1).required()
});


export const createQuestionSchema = Joi.object({
questionText: Joi.string().trim().min(10).max(500).required(),
options: Joi.array().length(4).items(option).required(),
correctIndex: Joi.number().integer().min(0).max(3).required(),
difficulty: Joi.string().valid('easy', 'medium', 'hard').default('easy'),
category: Joi.string().trim().default('general'),
targetAudience: Joi.string().valid('male', 'female', 'kids').default('male'),
isActive: Joi.boolean().default(true)
});


export const updateQuestionSchema = Joi.object({
questionText: Joi.string().trim().min(10).max(500),
options: Joi.array().length(4).items(option),
correctIndex: Joi.number().integer().min(0).max(3),
difficulty: Joi.string().valid('easy', 'medium', 'hard'),
category: Joi.string().trim(),
targetAudience: Joi.string().valid('male', 'female', 'kids'),
isActive: Joi.boolean()
}).min(1);


export const listQuerySchema = Joi.object({
q: Joi.string().allow(''),
category: Joi.string(),
difficulty: Joi.string().valid('easy', 'medium', 'hard'),
targetAudience: Joi.string().valid('male', 'female', 'kids'),
isActive: Joi.boolean().truthy('true').falsy('false'),
page: Joi.number().integer().min(1).default(1),
limit: Joi.number().integer().min(1).max(100).default(10),
sort: Joi.string().valid('createdAt', 'updatedAt', 'difficulty', 'category', 'targetAudience').default('createdAt'),
order: Joi.string().valid('asc', 'desc').default('desc')
});