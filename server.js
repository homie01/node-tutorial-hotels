import express from 'express';
import './db.js';

//import Routers Files
import menuRoutes from './routes/menuRoutes.js';
import personRoutes from './routes/personRoutes.js';

const app = express();
app.use(express.json());

//Use Routers Files
app.use('/person', personRoutes);
app.use('/menu', menuRoutes);

app.get('/', (req, res) => {
  res.send('Hello! Welcome to my hotel.');
});

app.listen(3000, () => {
  console.log('Listening on port 3000');
});
