import mongoose from 'mongoose';
import bcrypt from 'bcrypt';
const userSchema = new mongoose.Schema({
  username: {
    type: String,
    required: [true, 'Username is required'],
    unique: [true, 'username must be unique'],
    lowercase: [true, 'username must be lowercase'],
  },
  email: {
    type: String,
    required: [true, 'Email is required'],
    lowercase: [true, 'Email must be lowercase'],
    unique: [true, 'Email must be unique'],
  },
  password: {
    type: text,
    required: [true, "Password is required"]
  },
});

userSchema.pre('save', async function () {
  if (!this.isModified('password')) {
    return;
  }
  const salt=await bcrypt.genSalt()
  this.password = await bcrypt.hash(this.password,salt);
});

export const user = mongoose.model('User', userSchema);
