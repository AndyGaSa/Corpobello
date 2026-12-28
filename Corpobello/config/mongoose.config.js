import mongoose from 'mongoose';

const connectDB = (handler) => async (req, res) => {
  try {
    if (!mongoose.connections[0].readyState) {
      await mongoose.connect(process.env.NEXT_PUBLIC_MONGODB_URL, {
        serverSelectionTimeoutMS: 5000,
      });
    }
    return await handler(req, res);
  } catch (error) {
    console.error('DB/API error:', error.message);
    if (!res.headersSent) {
      return res.status(503).json({ message: 'Servicio no disponible temporalmente' });
    }
    return undefined;
  }
};

export default connectDB;
