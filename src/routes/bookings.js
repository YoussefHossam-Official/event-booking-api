import { Router } from 'express';
import Booking from '../models/Booking.js';
import Event from '../models/Event.js';
const router = Router();
router.post('/', async (req,res)=>{
  const { event: eventId, name, email, seats=1 } = req.body;
  const ev = await Event.findById(eventId);
  if(!ev) return res.status(404).json({ message:'Event not found' });
  const totalBooked = (await Booking.find({ event: eventId })).reduce((s,b)=>s+b.seats,0);
  if (totalBooked + seats > (ev.capacity || 9999)) return res.status(400).json({ message: 'Not enough seats' });
  const b = await Booking.create({ event: eventId, name, email, seats });
  res.status(201).json(b);
});
router.get('/event/:eventId', async (req,res)=>{ const list = await Booking.find({ event: req.params.eventId }); res.json(list); });
export default router;
