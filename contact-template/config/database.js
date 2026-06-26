import mongoose from 'mongoose';

const connectDB = async () => {
  try {
    const uri = process.env.MONGO_URI || 'mongodb://localhost:27017/Contactapp';
    await mongoose.connect(uri);
    console.log('Connected To Database Successfully');
  } catch (err) {
    console.error(err);
  }
};  

export default connectDB;