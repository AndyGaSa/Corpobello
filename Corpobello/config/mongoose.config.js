import mongoose from 'mongoose';

const connectDB = (handler) => async (req, res) => {
  if (mongoose.connections[0].readyState) {
    // Use current db connection
    console.log(`Request method: ${req.method}`);
    return handler(req, res);
  }
  // Use new db connection
  // mongoose >= 7 rejects useNewUrlParser/useUnifiedTopology options.
  await mongoose.connect(process.env.NEXT_PUBLIC_MONGODB_URL);
  console.log(`Request entry: ${req.method}`);
  return handler(req, res);
};

export default connectDB;
