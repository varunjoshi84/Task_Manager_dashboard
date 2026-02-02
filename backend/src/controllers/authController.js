import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import User from '../models/User.js';
import { sendError } from '../utils/errors.js';

const JWT_EXPIRES = process.env.JWT_COOKIE_EXPIRES || 7; // days

/**
 * Create JWT and set HttpOnly cookie (or return token for header-based auth).
 */
function createTokenAndSend(user, res, statusCode = 200) {
  const token = jwt.sign(
    { id: user._id },
    process.env.JWT_SECRET,
    { expiresIn: `${JWT_EXPIRES}d` }
  );

  const cookieOptions = {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    maxAge: JWT_EXPIRES * 24 * 60 * 60 * 1000,
  };

  res.cookie('token', token, cookieOptions);
  res.status(statusCode).json({
    success: true,
    message: statusCode === 201 ? 'User created' : 'Logged in',
    user: { id: user._id, name: user.name, email: user.email },
    token, // optional: for clients that store in memory/header
  });
}

/**
 * POST /api/v1/auth/signup
 * Body: { name, email, password }
 */
export async function signup(req, res, next) {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return sendError(res, 400, 'Name, email and password are required');
    }
    if (password.length < 6) {
      return sendError(res, 400, 'Password must be at least 6 characters');
    }

    const existing = await User.findOne({ email: email.toLowerCase() });
    if (existing) {
      return sendError(res, 400, 'A user with this email already exists');
    }

    const user = await User.create({ name: name.trim(), email: email.toLowerCase().trim(), password });
    createTokenAndSend(user, res, 201);
  } catch (err) {
    next(err);
  }
}

/**
 * POST /api/v1/auth/login
 * Body: { email, password }
 */
export async function login(req, res, next) {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return sendError(res, 400, 'Email and password are required');
    }

    const user = await User.findOne({ email: email.toLowerCase() }).select('+password');
    if (!user) {
      return sendError(res, 401, 'Invalid email or password');
    }

    const match = await bcrypt.compare(password, user.password);
    if (!match) {
      return sendError(res, 401, 'Invalid email or password');
    }

    user.password = undefined;
    createTokenAndSend(user, res);
  } catch (err) {
    next(err);
  }
}

/**
 * POST /api/v1/auth/logout
 * Clears the HttpOnly cookie.
 */
export function logout(req, res) {
  res.cookie('token', '', { httpOnly: true, maxAge: 0 });
  res.json({ success: true, message: 'Logged out' });
}
