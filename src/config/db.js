import mongoose from 'mongoose';

// In-memory storage for development/testing when MongoDB isn't available
const inMemoryDB = {
  questions: [],
  games: []
};

export async function connectDB(uri) {
  try {
    mongoose.set('strictQuery', true);
    await mongoose.connect(uri, { dbName: 'kbc' });
    console.log('✅ MongoDB connected');
    return true;
  } catch (error) {
    console.log('⚠️ MongoDB connection failed, using in-memory storage');
    console.log('To fix this, either:');
    console.log('1. Install MongoDB locally');
    console.log('2. Use MongoDB Atlas (cloud)');
    console.log('3. Set up a .env file with MONGODB_URI');
    return false;
  }
}

// Export in-memory DB for fallback
export { inMemoryDB };