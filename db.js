import mongoose from 'mongoose';

const mongoURL =
  'mongodb+srv://parthiv15:Parthiv%402004@cluster0.az2ix8g.mongodb.net/';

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
