import Task from '../models/Task.js';
import { sendError } from '../utils/errors.js';

/**
 * POST /api/v1/tasks
 * Body: { title, description?, status? }
 */
export async function createTask(req, res, next) {
  try {
    const { title, description, status } = req.body;
    if (!title || !title.trim()) {
      return sendError(res, 400, 'Title is required');
    }
    const task = await Task.create({
      title: title.trim(),
      description: (description || '').trim(),
      status: status === 'completed' ? 'completed' : 'pending',
      user: req.user._id,
    });
    res.status(201).json({ success: true, task });
  } catch (err) {
    next(err);
  }
}

/**
 * GET /api/v1/tasks
 * Query: search (title), status (pending|completed)
 */
export async function getTasks(req, res, next) {
  try {
    const { search, status } = req.query;
    const filter = { user: req.user._id };
    if (status === 'pending' || status === 'completed') filter.status = status;
    if (search && search.trim()) {
      filter.title = { $regex: search.trim(), $options: 'i' };
    }
    const tasks = await Task.find(filter).sort({ createdAt: -1 });
    res.json({ success: true, tasks });
  } catch (err) {
    next(err);
  }
}

/**
 * GET /api/v1/tasks/:id
 */
export async function getTask(req, res, next) {
  try {
    const task = await Task.findOne({ _id: req.params.id, user: req.user._id });
    if (!task) return sendError(res, 404, 'Task not found');
    res.json({ success: true, task });
  } catch (err) {
    next(err);
  }
}

/**
 * PUT /api/v1/tasks/:id
 * Body: { title?, description?, status? }
 */
export async function updateTask(req, res, next) {
  try {
    const task = await Task.findOne({ _id: req.params.id, user: req.user._id });
    if (!task) return sendError(res, 404, 'Task not found');

    const { title, description, status } = req.body;
    if (title !== undefined) task.title = title.trim();
    if (description !== undefined) task.description = description.trim();
    if (status === 'pending' || status === 'completed') task.status = status;

    await task.save();
    res.json({ success: true, task });
  } catch (err) {
    next(err);
  }
}

/**
 * DELETE /api/v1/tasks/:id
 */
export async function deleteTask(req, res, next) {
  try {
    const task = await Task.findOneAndDelete({ _id: req.params.id, user: req.user._id });
    if (!task) return sendError(res, 404, 'Task not found');
    res.json({ success: true, message: 'Task deleted' });
  } catch (err) {
    next(err);
  }
}
