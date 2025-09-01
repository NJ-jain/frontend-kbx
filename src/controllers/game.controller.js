import { Question } from '../models/Question.js';
import { ApiResponse } from '../utils/ApiResponse.js';
import { asyncHandler } from '../middlewares/asyncHandler.js';

// Prize money for each question level
const PRIZE_MONEY = [
  1000, 2000, 4000, 8000, 16000, 32000, 64000, 125000, 250000, 500000,
  1000000, 2000000, 4000000, 8000000, 10000000
];

// Safe havens (guaranteed money even if wrong)
const SAFE_HAVENS = [1000, 32000, 1000000];

// Get 15 random questions for the game
const getGameQuestions = asyncHandler(async (req, res) => {
  try {
    // Get 15 random questions from the database
    const questions = await Question.aggregate([
      { $sample: { size: 15 } }
    ]);

    if (questions.length < 15) {
      return res.status(400).json(
        new ApiResponse(400, null, "Not enough questions in database. Need at least 15 questions.")
      );
    }

    // Map questions to game format with prize money
    const gameQuestions = questions.map((question, index) => ({
      questionNumber: index + 1,
      question: question.questionText,
      options: question.options.map(opt => opt.text),
      correctAnswer: question.options[question.correctIndex].text,
      explanation: `The correct answer is ${question.options[question.correctIndex].text}`,
      prizeMoney: PRIZE_MONEY[index],
      isSafeHaven: SAFE_HAVENS.includes(PRIZE_MONEY[index]),
      category: question.category || 'General'
    }));

    res.status(200).json(
      new ApiResponse(200, { questions: gameQuestions }, "Game questions retrieved successfully")
    );
  } catch (error) {
    res.status(500).json(
      new ApiResponse(500, null, "Error retrieving game questions")
    );
  }
});

// Get lifelines for the game
const getLifelines = asyncHandler(async (req, res) => {
  const lifelines = [
    {
      id: 'fifty-fifty',
      name: '50:50',
      description: 'Remove two wrong answers',
      available: true,
      used: false
    },
    {
      id: 'audience-poll',
      name: 'Audience Poll',
      description: 'Get audience opinion',
      available: true,
      used: false
    },
    {
      id: 'phone-a-friend',
      name: 'Phone a Friend',
      description: 'Call a friend for help',
      available: true,
      used: false
    }
  ];

  res.status(200).json(
    new ApiResponse(200, { lifelines }, "Lifelines retrieved successfully")
  );
});

// Use 50:50 lifeline
const useFiftyFifty = asyncHandler(async (req, res) => {
  const { questionId, options, correctAnswer } = req.body;

  // Remove two wrong options
  const wrongOptions = options.filter(option => option !== correctAnswer);
  const optionsToRemove = wrongOptions.sort(() => 0.5 - Math.random()).slice(0, 2);
  const remainingOptions = options.filter(option => 
    option === correctAnswer || !optionsToRemove.includes(option)
  );

  res.status(200).json(
    new ApiResponse(200, { 
      remainingOptions,
      removedOptions: optionsToRemove
    }, "50:50 lifeline applied successfully")
  );
});

// Get audience poll results
const getAudiencePoll = asyncHandler(async (req, res) => {
  const { options, correctAnswer } = req.body;

  // Simulate audience poll results
  const pollResults = options.map(option => {
    if (option === correctAnswer) {
      // Correct answer gets higher percentage
      return {
        option,
        percentage: Math.floor(Math.random() * 30) + 40 // 40-70%
      };
    } else {
      // Wrong answers get lower percentages
      return {
        option,
        percentage: Math.floor(Math.random() * 20) + 5 // 5-25%
      };
    }
  });

  // Normalize percentages to sum to 100
  const total = pollResults.reduce((sum, result) => sum + result.percentage, 0);
  pollResults.forEach(result => {
    result.percentage = Math.round((result.percentage / total) * 100);
  });

  res.status(200).json(
    new ApiResponse(200, { pollResults }, "Audience poll results generated")
  );
});

// Phone a friend simulation
const phoneAFriend = asyncHandler(async (req, res) => {
  const { options, correctAnswer } = req.body;

  // Simulate friend's advice
  const friendAdvice = {
    option: correctAnswer,
    confidence: Math.floor(Math.random() * 30) + 60, // 60-90% confidence
    message: `I think the answer is ${correctAnswer}, but I'm not completely sure.`
  };

  res.status(200).json(
    new ApiResponse(200, { friendAdvice }, "Friend advice generated")
  );
});

// Check answer and calculate winnings
const checkAnswer = asyncHandler(async (req, res) => {
  const { questionNumber, selectedAnswer, correctAnswer, prizeMoney } = req.body;

  const isCorrect = selectedAnswer === correctAnswer;
  const isSafeHaven = SAFE_HAVENS.includes(prizeMoney);
  
  let winnings = 0;
  let gameOver = false;

  if (isCorrect) {
    winnings = prizeMoney;
    if (questionNumber === 15) {
      gameOver = true; // Won the game
    }
  } else {
    if (isSafeHaven) {
      // Player gets the safe haven amount
      winnings = prizeMoney;
    } else {
      // Player loses everything and game ends
      winnings = 0;
      gameOver = true;
    }
  }

  res.status(200).json(
    new ApiResponse(200, {
      isCorrect,
      winnings,
      gameOver,
      isSafeHaven,
      message: isCorrect 
        ? `Correct! You've won ₹${prizeMoney.toLocaleString()}`
        : isSafeHaven 
          ? `Wrong answer, but you're safe! You keep ₹${prizeMoney.toLocaleString()}`
          : `Wrong answer! Game Over. You've won ₹${winnings.toLocaleString()}`
    }, "Answer checked successfully")
  );
});

export {
  getGameQuestions,
  getLifelines,
  useFiftyFifty,
  getAudiencePoll,
  phoneAFriend,
  checkAnswer
};
