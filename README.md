# KBC Backend

A Node.js/Express backend for a Kaun Banega Crorepati (KBC) style quiz application with MongoDB.

## Features

- RESTful API for managing quiz questions
- MongoDB integration with Mongoose ODM
- Input validation using Joi
- Error handling middleware
- Soft delete functionality
- Pagination and filtering
- Security middleware (Helmet, CORS)

## Prerequisites

- Node.js (v16 or higher)
- MongoDB (local or cloud instance)
- npm or yarn

## Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd kbc-backend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the root directory:
```env
# Server Configuration
PORT=5000
NODE_ENV=development

# MongoDB Configuration
MONGO_URI=mongodb://localhost:27017/kbc-backend

# JWT Configuration (for future use)
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
JWT_EXPIRES_IN=7d
```

4. Start the development server:
```bash
npm run dev
```

## API Endpoints

### Questions

#### Create Question
- **POST** `/api/questions`
- **Body:**
```json
{
  "questionText": "What is the capital of India?",
  "options": [
    {"label": "A", "text": "Mumbai"},
    {"label": "B", "text": "Delhi"},
    {"label": "C", "text": "Kolkata"},
    {"label": "D", "text": "Chennai"}
  ],
  "correctIndex": 1,
  "difficulty": "easy",
  "category": "geography",
  "isActive": true
}
```

#### Get All Questions
- **GET** `/api/questions?page=1&limit=10&category=geography&difficulty=easy`

#### Get Question by ID
- **GET** `/api/questions/:id`

#### Update Question
- **PUT** `/api/questions/:id`
- **Body:** Same as create (all fields optional)

#### Soft Delete Question
- **DELETE** `/api/questions/:id`

#### Hard Delete Question
- **DELETE** `/api/questions/:id/hard`

### Health Check
- **GET** `/health`

## Scripts

- `npm run dev` - Start development server with nodemon
- `npm start` - Start production server
- `npm run lint` - Run ESLint

## Project Structure

```
src/
├── controllers/     # Route handlers
├── middlewares/     # Express middlewares
├── models/         # Mongoose models
├── routes/         # Express routes
├── utils/          # Utility classes
├── validators/     # Joi validation schemas
├── app.js          # Express app setup
└── server.js       # Server entry point
```

## Error Handling

The application uses a centralized error handling system with custom `ApiError` and `ApiResponse` classes. All errors are caught and formatted consistently.

## Security

- Helmet.js for security headers
- CORS enabled
- Input validation with Joi
- Request size limits

## Development

The application is set up with ESLint for code quality. Run `npm run lint` to check for code style issues.
