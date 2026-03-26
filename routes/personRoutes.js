import express from 'express';
import Person from '../models/Person.js';

const router = express.Router();

router.post('/', async (req, res) => {
  try {
    const newPerson = new Person(req.body);
    const savedPerson = await newPerson.save();

    console.log('Data saved successfully');
    res.status(200).json(savedPerson);
  } catch (error) {
    console.error('Error saving person:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// GET Method to get person data
router.get('/', async (req, res) => {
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
    const response = await Person.findOneAndDelete(personId);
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

export default router;
