import User from '../models/User.js';
import { sendError } from '../utils/errors.js';

/**
 * GET /api/v1/me
 * Returns current user profile (protected).
 */
export async function getMe(req, res, next) {
  try {
    res.json({ success: true, user: req.user });
  } catch (err) {
    next(err);
  }
}

/**
 * PUT /api/v1/me
 * Body: { name?, email? }
 * Update current user profile.
 */
export async function updateMe(req, res, next) {
  try {
  const { name, email } = req.body;
  const updates = {};
  if (name !== undefined) updates.name = name.trim();
  if (email !== undefined) updates.email = email.toLowerCase().trim();

  const user = await User.findByIdAndUpdate(
    req.user._id,
    { $set: updates },
    { new: true, runValidators: true }
  ).select('-password');

  res.json({ success: true, user });
  } catch (err) {
    next(err);
  }
}
