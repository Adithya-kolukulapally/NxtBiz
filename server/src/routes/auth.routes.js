import bcrypt from 'bcryptjs';
import express from 'express';
import { z } from 'zod';
import { signAccessToken, signRefreshToken, verifyRefreshToken } from '../config/tokens.js';
import { requireAuth } from '../middleware/auth.js';
import { validate } from '../middleware/validate.js';
import { User } from '../models/User.js';

export const authRouter = express.Router();

const authSchema = z.object({
  body: z.object({
    name: z.string().min(2).optional(),
    email: z.string().email(),
    password: z.string().min(8)
  })
});

function setAuthCookies(res, accessToken, refreshToken) {
  const cookieOptions = {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production'
  };

  res.cookie('accessToken', accessToken, { ...cookieOptions, maxAge: 15 * 60 * 1000 });
  res.cookie('refreshToken', refreshToken, { ...cookieOptions, maxAge: 7 * 24 * 60 * 60 * 1000 });
}

function serializeUser(user) {
  return {
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role,
    active: user.active
  };
}

authRouter.post('/register', validate(authSchema), async (req, res, next) => {
  try {
    const { name, email, password } = req.validated.body;
    const existing = await User.findOne({ email });

    if (existing) {
      const error = new Error('Email is already registered');
      error.status = 409;
      throw error;
    }

    const passwordHash = await bcrypt.hash(password, 12);
    const user = await User.create({
      name: name || email.split('@')[0],
      email,
      passwordHash,
      role: 'Viewer'
    });

    const accessToken = signAccessToken(user);
    const refreshToken = signRefreshToken(user);
    user.refreshTokenHash = await bcrypt.hash(refreshToken, 12);
    await user.save();
    setAuthCookies(res, accessToken, refreshToken);

    res.status(201).json({ user: serializeUser(user), accessToken });
  } catch (error) {
    next(error);
  }
});

authRouter.post('/login', validate(authSchema), async (req, res, next) => {
  try {
    const { email, password } = req.validated.body;
    const user = await User.findOne({ email });

    if (!user || !user.active || !(await bcrypt.compare(password, user.passwordHash))) {
      const error = new Error('Invalid email or password');
      error.status = 401;
      throw error;
    }

    const accessToken = signAccessToken(user);
    const refreshToken = signRefreshToken(user);
    user.refreshTokenHash = await bcrypt.hash(refreshToken, 12);
    user.lastLoginAt = new Date();
    await user.save();
    setAuthCookies(res, accessToken, refreshToken);

    res.json({ user: serializeUser(user), accessToken });
  } catch (error) {
    next(error);
  }
});

authRouter.post('/refresh', async (req, res, next) => {
  try {
    const refreshToken = req.cookies?.refreshToken || req.body?.refreshToken;

    if (!refreshToken) {
      const error = new Error('Refresh token required');
      error.status = 401;
      throw error;
    }

    const decoded = verifyRefreshToken(refreshToken);
    const user = await User.findById(decoded.sub);

    if (!user?.refreshTokenHash || !(await bcrypt.compare(refreshToken, user.refreshTokenHash))) {
      const error = new Error('Invalid refresh token');
      error.status = 401;
      throw error;
    }

    const nextAccessToken = signAccessToken(user);
    const nextRefreshToken = signRefreshToken(user);
    user.refreshTokenHash = await bcrypt.hash(nextRefreshToken, 12);
    await user.save();
    setAuthCookies(res, nextAccessToken, nextRefreshToken);

    res.json({ user: serializeUser(user), accessToken: nextAccessToken });
  } catch (error) {
    next(error);
  }
});

authRouter.post('/logout', requireAuth, async (req, res, next) => {
  try {
    await User.findByIdAndUpdate(req.user.id, { refreshTokenHash: null });
    res.clearCookie('accessToken');
    res.clearCookie('refreshToken');
    res.json({ message: 'Logged out of NxtBiz' });
  } catch (error) {
    next(error);
  }
});

authRouter.get('/me', requireAuth, (req, res) => {
  res.json({ user: serializeUser(req.user) });
});
