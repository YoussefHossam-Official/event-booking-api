import { Router } from 'express';
import Event from '../models/Event.js';
const router = Router();
router.post('/', async (req,res)=>{ const e = await Event.create(req.body); res.status(201).json(e); });
router.get('/', async (req,res)=>{ const list = await Event.find().sort({date:1}); res.json(list); });
router.get('/:id', async (req,res)=>{ const e = await Event.findById(req.params.id); if(!e) return res.status(404).end(); res.json(e); });
router.patch('/:id', async (req,res)=>{ const e = await Event.findByIdAndUpdate(req.params.id, req.body, { new:true }); res.json(e); });
router.delete('/:id', async (req,res)=>{ await Event.findByIdAndDelete(req.params.id); res.json({message:'Deleted'}); });
export default router;
