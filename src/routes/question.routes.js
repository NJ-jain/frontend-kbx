import { Router } from 'express';
import { adminOnly } from '../middlewares/auth.js';
import { asyncHandler } from '../middlewares/asyncHandler.js';
import {
    createQuestion,
    getQuestion,
    listQuestions,
    updateQuestion,
    softDeleteQuestion,
    hardDeleteQuestion
} from '../controllers/question.controller.js';

const router = Router();

// Admin-only hooks are stubbed; remove adminOnly if you don't want auth.
router.post('/', adminOnly, asyncHandler(createQuestion));
router.get('/', adminOnly, asyncHandler(listQuestions));
router.get('/:id', adminOnly, asyncHandler(getQuestion));
router.put('/:id', adminOnly, asyncHandler(updateQuestion));
router.delete('/:id', adminOnly, asyncHandler(softDeleteQuestion));
router.delete('/:id/hard', adminOnly, asyncHandler(hardDeleteQuestion));

export default router;