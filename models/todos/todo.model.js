import mongoose from 'mongoose';
import { Schema } from 'mongoose';

const todoSchema = new Schema({
  authorId: {
    type: Schema.Types.ObjectId,
    required: [true, 'Todo must have an author'],
    ref: 'User',
  },
  title: {
    type: String,
    required: [true, 'Title is required'],
  },
  description: {
    type: String,
  },
  isDone: {
    type: Boolean,
    required: [true, 'Status input is required'],
  },
  priority: {
    type: String,
    enum: {
      values: ['High', 'Medium', 'Low'],
      message: `{VALUE} is not allowed}`,
    },
  },
});

export const todo = mongoose.model('Todo', todoSchema);
