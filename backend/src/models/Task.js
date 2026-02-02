import mongoose from 'mongoose';

const taskSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Title is required'],
      trim: true,
    },
    description: {
      type: String,
      default: '',
      trim: true,
    },
    status: {
      type: String,
      enum: { values: ['pending', 'completed'], message: 'Status must be pending or completed' },
      default: 'pending',
    },
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
  },
  { timestamps: true }
);

// Index for faster queries by user and status
taskSchema.index({ user: 1, status: 1 });
taskSchema.index({ user: 1, title: 'text' });

export default mongoose.model('Task', taskSchema);
