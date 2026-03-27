import './loadEnv.js';
import mongoose from 'mongoose';

const mongoURL = process.env.MONGODB_URL;

if (!mongoURL) {
  throw new Error('MONGODB_URL is not defined in the environment');
}

mongoose.connect(mongoURL, { dbName: 'restaurant' });

export const db = mongoose.connection;

db.on('connected', () => {
  console.log('Connected to MongoDB Server');
});

db.on('error', (err) => {
  console.log('MongoDB Connection error:', err);
});

db.on('disconnected', () => {
  console.log('MongoDB disconnected ');
});

export default db;
