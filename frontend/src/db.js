import mongoose from 'mongoose';

const connectDB = async () => {
  const mongoUri =
    import.meta.env.VITE_MONGO_URI ||
    import.meta.env.VITE_DATABASE_URI ||
    import.meta.env.MONGO_URI ||
    import.meta.env.DATABASE_URI;

  if (!mongoUri) {
    throw new Error('MongoDB connection string is not defined');
  }

  try {
    await mongoose.connect(mongoUri);
    console.log('MongoDB connected');
  } catch (error) {
    console.error('Error connecting to MongoDB:', error);
    throw error;
  }
};

export default connectDB;