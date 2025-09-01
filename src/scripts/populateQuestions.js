import mongoose from 'mongoose';
import dotenv from 'dotenv';
import { Question } from '../models/Question.js';

dotenv.config();

const sampleQuestions = [
  {
    questionText: "What is the capital of India?",
    options: [
      { label: "A", text: "Mumbai" },
      { label: "B", text: "Delhi" },
      { label: "C", text: "Kolkata" },
      { label: "D", text: "Chennai" }
    ],
    correctIndex: 1,
    category: "Geography",
    difficulty: "easy",
    targetAudience: "male",
    isActive: true
  },
  {
    questionText: "Which planet is known as the Red Planet?",
    options: [
      { label: "A", text: "Venus" },
      { label: "B", text: "Mars" },
      { label: "C", text: "Jupiter" },
      { label: "D", text: "Saturn" }
    ],
    correctIndex: 1,
    category: "Science",
    difficulty: "easy",
    targetAudience: "male",
    isActive: true
  },
  {
    questionText: "Who wrote 'Romeo and Juliet'?",
    options: [
      { label: "A", text: "Charles Dickens" },
      { label: "B", text: "William Shakespeare" },
      { label: "C", text: "Jane Austen" },
      { label: "D", text: "Mark Twain" }
    ],
    correctIndex: 1,
    category: "Literature",
    difficulty: "medium",
    targetAudience: "male",
    isActive: true
  },
  {
    questionText: "What is the chemical symbol for gold?",
    options: [
      { label: "A", text: "Ag" },
      { label: "B", text: "Au" },
      { label: "C", text: "Fe" },
      { label: "D", text: "Cu" }
    ],
    correctIndex: 1,
    category: "Science",
    difficulty: "medium",
    targetAudience: "male",
    isActive: true
  },
  {
    questionText: "Which year did India gain independence?",
    options: [
      { label: "A", text: "1945" },
      { label: "B", text: "1946" },
      { label: "C", text: "1947" },
      { label: "D", text: "1948" }
    ],
    correctIndex: 2,
    category: "History",
    difficulty: "easy",
    targetAudience: "male",
    isActive: true
  },
  {
    questionText: "What is the largest ocean on Earth?",
    options: [
      { label: "A", text: "Atlantic Ocean" },
      { label: "B", text: "Indian Ocean" },
      { label: "C", text: "Arctic Ocean" },
      { label: "D", text: "Pacific Ocean" }
    ],
    correctIndex: 3,
    category: "Geography",
    difficulty: "easy",
    targetAudience: "male",
    isActive: true
  },
  {
    questionText: "Who painted the Mona Lisa?",
    options: [
      { label: "A", text: "Vincent van Gogh" },
      { label: "B", text: "Leonardo da Vinci" },
      { label: "C", text: "Pablo Picasso" },
      { label: "D", text: "Michelangelo" }
    ],
    correctIndex: 1,
    category: "Art",
    difficulty: "medium",
    targetAudience: "male",
    isActive: true
  },
  {
    questionText: "What is the square root of 144?",
    options: [
      { label: "A", text: "10" },
      { label: "B", text: "11" },
      { label: "C", text: "12" },
      { label: "D", text: "13" }
    ],
    correctIndex: 2,
    category: "Mathematics",
    difficulty: "easy",
    targetAudience: "male",
    isActive: true
  },
  {
    questionText: "Which country is home to the kangaroo?",
    options: [
      { label: "A", text: "New Zealand" },
      { label: "B", text: "South Africa" },
      { label: "C", text: "Australia" },
      { label: "D", text: "Brazil" }
    ],
    correctIndex: 2,
    category: "Geography",
    difficulty: "easy",
    targetAudience: "male",
    isActive: true
  },
  {
    questionText: "What is the main component of the sun?",
    options: [
      { label: "A", text: "Liquid lava" },
      { label: "B", text: "Molten iron" },
      { label: "C", text: "Hot gases" },
      { label: "D", text: "Solid rock" }
    ],
    correctIndex: 2,
    category: "Science",
    difficulty: "medium",
    targetAudience: "male",
    isActive: true
  },
  {
    questionText: "Who is known as the 'Father of the Nation' in India?",
    options: [
      { label: "A", text: "Jawaharlal Nehru" },
      { label: "B", text: "Mahatma Gandhi" },
      { label: "C", text: "Subhas Chandra Bose" },
      { label: "D", text: "Sardar Patel" }
    ],
    correctIndex: 1,
    category: "History",
    difficulty: "easy",
    targetAudience: "male",
    isActive: true
  },
  {
    questionText: "What is the currency of Japan?",
    options: [
      { label: "A", text: "Yuan" },
      { label: "B", text: "Won" },
      { label: "C", text: "Yen" },
      { label: "D", text: "Ringgit" }
    ],
    correctIndex: 2,
    category: "Geography",
    difficulty: "medium",
    targetAudience: "male",
    isActive: true
  },
  {
    questionText: "Which element has the chemical symbol 'O'?",
    options: [
      { label: "A", text: "Osmium" },
      { label: "B", text: "Oxygen" },
      { label: "C", text: "Oganesson" },
      { label: "D", text: "Osmium" }
    ],
    correctIndex: 1,
    category: "Science",
    difficulty: "easy",
    targetAudience: "male",
    isActive: true
  },
  {
    questionText: "What is the largest mammal in the world?",
    options: [
      { label: "A", text: "African Elephant" },
      { label: "B", text: "Blue Whale" },
      { label: "C", text: "Giraffe" },
      { label: "D", text: "Polar Bear" }
    ],
    correctIndex: 1,
    category: "Science",
    difficulty: "medium",
    targetAudience: "male",
    isActive: true
  },
  {
    questionText: "Who discovered gravity?",
    options: [
      { label: "A", text: "Albert Einstein" },
      { label: "B", text: "Isaac Newton" },
      { label: "C", text: "Galileo Galilei" },
      { label: "D", text: "Nikola Tesla" }
    ],
    correctIndex: 1,
    category: "Science",
    difficulty: "medium",
    targetAudience: "male",
    isActive: true
  },
  {
    questionText: "What is the national flower of India?",
    options: [
      { label: "A", text: "Rose" },
      { label: "B", text: "Lotus" },
      { label: "C", text: "Sunflower" },
      { label: "D", text: "Tulip" }
    ],
    correctIndex: 1,
    category: "General Knowledge",
    difficulty: "easy",
    targetAudience: "male",
    isActive: true
  },
  {
    questionText: "Which is the highest mountain in the world?",
    options: [
      { label: "A", text: "K2" },
      { label: "B", text: "Mount Everest" },
      { label: "C", text: "Kangchenjunga" },
      { label: "D", text: "Lhotse" }
    ],
    correctIndex: 1,
    category: "Geography",
    difficulty: "easy",
    targetAudience: "male",
    isActive: true
  },
  {
    questionText: "What is the speed of light?",
    options: [
      { label: "A", text: "299,792 km/s" },
      { label: "B", text: "199,792 km/s" },
      { label: "C", text: "399,792 km/s" },
      { label: "D", text: "499,792 km/s" }
    ],
    correctIndex: 0,
    category: "Science",
    difficulty: "hard",
    targetAudience: "male",
    isActive: true
  },
  {
    questionText: "Who wrote 'The Great Gatsby'?",
    options: [
      { label: "A", text: "Ernest Hemingway" },
      { label: "B", text: "F. Scott Fitzgerald" },
      { label: "C", text: "John Steinbeck" },
      { label: "D", text: "William Faulkner" }
    ],
    correctIndex: 1,
    category: "Literature",
    difficulty: "medium",
    targetAudience: "male",
    isActive: true
  },
  {
    questionText: "What is the largest desert in the world?",
    options: [
      { label: "A", text: "Sahara Desert" },
      { label: "B", text: "Arabian Desert" },
      { label: "C", text: "Gobi Desert" },
      { label: "D", text: "Antarctic Desert" }
    ],
    correctIndex: 3,
    category: "Geography",
    difficulty: "medium",
    targetAudience: "male",
    isActive: true
  }
];

const populateQuestions = async () => {
  try {
    const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/kbc';
    
    await mongoose.connect(MONGODB_URI);
    console.log('Connected to MongoDB');

    // Clear existing questions
    await Question.deleteMany({});
    console.log('Cleared existing questions');

    // Insert sample questions
    const result = await Question.insertMany(sampleQuestions);
    console.log(`Successfully inserted ${result.length} questions`);

    console.log('Database populated successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Error populating database:', error);
    process.exit(1);
  }
};

populateQuestions();
