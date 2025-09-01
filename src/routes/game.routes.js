import express from 'express';
import {
  getGameQuestions,
  getLifelines,
  useFiftyFifty,
  getAudiencePoll,
  phoneAFriend,
  checkAnswer
} from '../controllers/game.controller.js';

const router = express.Router();

// Get 15 random questions for the game
router.get('/questions', getGameQuestions);

// Get available lifelines
router.get('/lifelines', getLifelines);

// Use 50:50 lifeline
router.post('/lifelines/fifty-fifty', useFiftyFifty);

// Use audience poll lifeline
router.post('/lifelines/audience-poll', getAudiencePoll);

// Use phone a friend lifeline
router.post('/lifelines/phone-a-friend', phoneAFriend);

// Check answer and calculate winnings
router.post('/check-answer', checkAnswer);

export default router;
