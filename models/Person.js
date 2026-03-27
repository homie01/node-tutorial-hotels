import mongoose from 'mongoose';
import bcrypt from 'bcrypt';
const personSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true,
  },
  age: {
    type: Number,
    min: 0,
  },
  work: {
    type: String,
    enum: ['chef', 'waiter', 'manager'],
    required: true,
  },
  mobile: {
    type: String,
    trim: true,
  },
  email: {
    type: String,
    required: true,
    trim: true,
    lowercase: true,
    unique: true,
  },
  salary: {
    type: Number,
    required: true,
    min: 0,
  },
  username: {
    type: String,
    required: true,
  },
  password: {
    type: String,
    required: true,
  },
});

personSchema.pre('save', async function () {
  const person = this;
  if (!person.isModified('password')) return;

  const salt = await bcrypt.genSalt(10);
  const hashedPassword = await bcrypt.hash(person.password, salt);
  person.password = hashedPassword;
});

personSchema.methods.comparePassword = async function (candidatePassword) {
  try {
    return await bcrypt.compare(candidatePassword, this.password);
  } catch (err) {
    throw err;
  }
};

const Person = mongoose.model('Person', personSchema);

export default Person;
