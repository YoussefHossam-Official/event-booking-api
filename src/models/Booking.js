import mongoose from 'mongoose';
const bookingSchema = new mongoose.Schema({
  event: { type: mongoose.Schema.Types.ObjectId, ref: 'Event', required: true },
  name: String,
  email: String,
  seats: { type: Number, default: 1 }
}, { timestamps: true });
export default mongoose.model('Booking', bookingSchema);
