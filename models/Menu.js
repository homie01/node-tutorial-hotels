import mongoose from 'mongoose';

const menuSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true,
  },
  price: { type: Number, required: true },
  taste: { type: String, enum: ['Sweet', 'Spicy', 'Sour'], required: true },
  is_drink: { type: Boolean, default: true },
  ingredients: { type: [String], default: [] },
  num_sales: { type: Number, default: 0 },
});

const Menu = mongoose.model('menu', menuSchema);

export default Menu;
