import express from 'express';
import Person from '../models/Person.js';
import jwtAuthMiddleware, { generateToken } from '../jwt.js';
const router = express.Router();



router.get('/profile', jwtAuthMiddleware, async (req, res) => {
  try {
    const userData = req.user;
    console.log('User Data:', userData);

    const userId = userData.id;
    const user = await Person.findById(userId);
  } catch (error) {
    console.error('Error during login:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});
// GET Method to get person data
router.get('/', jwtAuthMiddleware, async (req, res) => {
  try {
    const data = await Person.find();
    console.log('Data fetched');
    res.status(200).json(data);
  } catch (error) {
    console.error('Error saving person:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

router.get('/:workType', async (req, res) => {
  try {
    const workType = req.params.workType;
    if (
      workType === 'chef' ||
      workType === 'waiter' ||
      workType === 'manager'
    ) {
      const response = await Person.find({ work: workType });
      console.log('response fetched');
      res.status(200).json(response);
    } else {
      res.status(404).json({ error: 'invalid work type' });
    }
  } catch (error) {
    console.error('Error Saving menu', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

router.put('/:id', async (req, res) => {
  try {
    const personId = req.params.id;
    const updatedPersonData = req.body;

    const response = await Person.findByIdAndUpdate(
      personId,
      updatedPersonData,
      {
        new: true,
        runValidators: true,
      },
    );

    if (!response) {
      return res.status(404).json({ error: 'Person not found' });
    }

    console.log('Person data updated');
    res.status(200).json(response);
  } catch (error) {
    console.error('Error Found', error);
    res.status(500).json({ error: 'Internal Server error' });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    const personId = req.params.id;
    const response = await Person.findByIdAndDelete(personId);
    if (!response) {
      return res.status(404).json({ error: 'Person not found' });
    }
    console.log('Delete Data');
    res.status(200).json({ message: 'Perosn delete succesfully🥳' });
  } catch (error) {
    console.error('Error Found', error);
    res.status(500).json({ error: 'Internal Server error' });
  }
});

router.post('/signup', async (req, res) => {
  try {
    const newPerson = new Person(req.body);
    const savedPerson = await newPerson.save();

    console.log('Data saved successfully');

    const token = generateToken({
      id: savedPerson._id,
      username: savedPerson.username,
    });
    console.log('token is:', token);
    res.status(200).json({ response: savedPerson, token });
  } catch (error) {
    console.error('Error saving person:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

router.post('/login', async (req, res) => {
  try {
    const { username, password } = req.body;
    const user = await Person.findOne({ username });

    if (!user || !(await user.comparePassword(password))) {
      return res.status(401).json({ message: 'Invalid username or password' });
    }

    const payload = {
      id: user._id,
      username: user.username,
    };
    const token = generateToken(payload);
    res.json({ token });
  } catch (error) {
    console.error('Error during login:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

export default router;
