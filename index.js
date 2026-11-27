require('dotenv').config();
const express = require('express');
const axios = require('axios');
const app = express();

app.set('view engine', 'pug');
app.use(express.static(__dirname + '/public'));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

const PRIVATE_APP_ACCESS = process.env.PRIVATE_APP_ACCESS;
const OBJECT_TYPE = '2-272560970';

const headers = {
  Authorization: `Bearer ${PRIVATE_APP_ACCESS}`,
  'Content-Type': 'application/json'
};

// Route 1: Homepage - records list
app.get('/', async (req, res) => {
  const url = `https://api.hubapi.com/crm/v3/objects/${OBJECT_TYPE}?properties=name,species,age`;
  try {
    const resp = await axios.get(url, { headers });
    res.render('homepage', {
      title: 'Pets | Integrating With HubSpot I Practicum',
      pets: resp.data.results
    });
  } catch (err) {
    console.error(err.response?.data || err.message);
    res.status(500).send('Error fetching records');
  }
});

// Route 2: Form render
app.get('/update-cobj', (req, res) => {
  res.render('updates', {
    title: 'Update Custom Object Form | Integrating With HubSpot I Practicum'
  });
});

// Route 3: Form submit -> create record -> redirect
app.post('/update-cobj', async (req, res) => {
  const body = {
    properties: {
      name: req.body.name,
      species: req.body.species,
      age: req.body.age
    }
  };
  try {
    await axios.post(
      `https://api.hubapi.com/crm/v3/objects/${OBJECT_TYPE}`,
      body,
      { headers }
    );
    res.redirect('/');
  } catch (err) {
    console.error(err.response?.data || err.message);
    res.status(500).send('Error creating record');
  }
});

app.listen(3000, () => console.log('Listening on http://localhost:3000'));