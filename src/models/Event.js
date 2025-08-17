import mongoose from 'mongoose';
const eventSchema = new mongoose.Schema({
  title: String,
  description: String,
  date: Date,
  capacity: Number,
  location: String
}, { timestamps: true });
export default mongoose.model('Event', eventSchema);
