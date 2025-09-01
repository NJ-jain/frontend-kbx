import app from './app.js';
import { createServer } from 'http';
import { Server } from 'socket.io';
import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();

const server = createServer(app);
const io = new Server(server, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"]
  }
});

// Socket.io connection handling
io.on('connection', (socket) => {
  console.log('A user connected:', socket.id);

  // Join game room
  socket.on('joinGame', (data) => {
    socket.join('kbc-game');
    console.log(`User ${data.playerName} joined the game`);
    io.to('kbc-game').emit('playerJoined', { playerName: data.playerName });
  });

  // Start game
  socket.on('startGame', () => {
    console.log('Game started');
    io.to('kbc-game').emit('gameStarted');
  });

  // Submit answer
  socket.on('submitAnswer', (data) => {
    console.log('Answer submitted:', data);
    io.to('kbc-game').emit('answerSubmitted', data);
  });

  // Use lifeline
  socket.on('useLifeline', (data) => {
    console.log('Lifeline used:', data);
    io.to('kbc-game').emit('lifelineUsed', data);
  });

  // Disconnect
  socket.on('disconnect', () => {
    console.log('User disconnected:', socket.id);
  });
});

const PORT = process.env.PORT || 5000;
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/kbc';

// Try to connect to MongoDB, but don't exit if it fails
mongoose
  .connect(MONGODB_URI)
  .then(() => {
    console.log('✅ Connected to MongoDB');
    startServer();
  })
  .catch((error) => {
    console.log('⚠️ MongoDB connection failed, starting server with in-memory storage');
    console.log('Error:', error.message);
    startServer();
  });

function startServer() {
  server.listen(PORT, () => {
    console.log(`🚀 Server running on port ${PORT}`);
    console.log(`📡 API available at http://localhost:${PORT}/api`);
  });
}
