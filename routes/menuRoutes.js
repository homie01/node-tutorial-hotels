import express from 'express';
import Menu from '../models/Menu.js';

const router = express.Router();

//Data for Menu
router.post('/', async (req, res) => {
  try {
    const newMenu = new Menu(req.body);
    const savedMenu = await newMenu.save();
    console.log('Menu Card Data saved successfully');
    res.status(200).json(savedMenu);
  } catch (error) {
    console.error('Error saving Menu', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// GET Methid to find data
router.get('/', async (req, res) => {
  try {
    const data = await Menu.find();
    console.log(' Menu Data fetched');
    res.status(200).json(data);
  } catch (error) {
    console.error('Error Saving menu', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

router.get('/:tasteType', async (req, res) => {
  try {
    const tasteType = req.params.tasteType;
    if (
      tasteType === 'Sweet' ||
      tasteType === 'Spicy' ||
      tasteType === 'Sour'
    ) {
      const response = await Menu.find({ taste: tasteType });
      console.log('response fetched');
      res.status(200).json(response);
    } else {
      res.status(404).json({ error: 'invalid taste Type' });
    }
  } catch (error) {
    console.error('Error Saving menu', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

export default router;
