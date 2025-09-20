import express from 'express';
import morgan from 'morgan';

const app = express();

app.use(morgan('dev'));

app.set('view engine', 'ejs');

app.get('/', (req, res) => {
  // res.status(200).send('Hello from server.');

  const mascots = [
    { name: 'Sammy', organization: 'DigitalOcean', birth_year: 2012 },
    { name: 'Tux', organization: 'Linux', birth_year: 1996 },
    { name: 'Moby Dock', organization: 'Docker', birth_year: 2013 },
  ];

  const tagline =
    'No programming concept is complete without a cute animal mascot.';

  res.render('pages/index', {
    mascots,
    tagline,
  });
});

app.get('/about', (req, res) => {
  res.render('pages/about');
});

const PORT = 8000;
app.listen(PORT, () => {
  console.log(`Server is listening on port ${PORT}...`);
});
