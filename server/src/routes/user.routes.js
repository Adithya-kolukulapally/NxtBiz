import bcrypt from 'bcryptjs';
import express from 'express';
import { z } from 'zod';
import { requireAuth, requireRoles } from '../middleware/auth.js';
import { validate } from '../middleware/validate.js';
import { User } from '../models/User.js';

export const userRouter = express.Router();

const createUserSchema = z.object({
  body: z.object({
    name: z.string().min(2),
    email: z.string().email(),
    password: z.string().min(8),
    role: z.enum(['Admin', 'Manager', 'Employee', 'Viewer']).default('Viewer')
  })
});

const updateUserSchema = z.object({
  params: z.object({ id: z.string().min(1) }),
  body: z.object({
    name: z.string().min(2).optional(),
    role: z.enum(['Admin', 'Manager', 'Employee', 'Viewer']).optional(),
    active: z.boolean().optional()
  })
});

userRouter.use(requireAuth);

userRouter.get('/', requireRoles('Admin', 'Manager'), async (_req, res, next) => {
  try {
    const users = await User.find().select('-passwordHash -refreshTokenHash').sort({ createdAt: -1 });
    res.json({ users });
  } catch (error) {
    next(error);
  }
});

userRouter.post('/', requireRoles('Admin'), validate(createUserSchema), async (req, res, next) => {
  try {
    const { name, email, password, role } = req.validated.body;
    const passwordHash = await bcrypt.hash(password, 12);
    const user = await User.create({ name, email, role, passwordHash });
    res.status(201).json({ user: { id: user.id, name: user.name, email: user.email, role: user.role, active: user.active } });
  } catch (error) {
    next(error);
  }
});

userRouter.put('/:id', requireRoles('Admin', 'Manager'), validate(updateUserSchema), async (req, res, next) => {
  try {
    const user = await User.findByIdAndUpdate(req.validated.params.id, req.validated.body, {
      new: true,
      runValidators: true
    }).select('-passwordHash -refreshTokenHash');

    if (!user) {
      const error = new Error('User not found');
      error.status = 404;
      throw error;
    }

    res.json({ user });
  } catch (error) {
    next(error);
  }
});

userRouter.delete('/:id', requireRoles('Admin'), async (req, res, next) => {
  try {
    await User.findByIdAndDelete(req.params.id);
    res.status(204).end();
  } catch (error) {
    next(error);
  }
});
