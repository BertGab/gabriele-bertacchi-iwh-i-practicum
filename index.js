require('dotenv').config();
const express = require('express');
const axios = require('axios');
const app = express();

app.set('view engine', 'pug');
app.use(express.static(__dirname + '/public'));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

const PRIVATE_APP_ACCESS = process.env.PRIVATE_APP_ACCESS_TOKEN;




app.get('/', async (req, res) => {
    const companiesUrl = 'https://api.hubapi.com/crm/v3/objects/companies';
    const headers = {
        Authorization: `Bearer ${PRIVATE_APP_ACCESS}`,
        'Content-Type': 'application/json'
    };
    const params = {
        properties: 'name,classe,livello,background'
    };

    try {
        const resp = await axios.get(companiesUrl, { headers, params });
        const data = resp.data.results;
        res.render('homepage', { title: 'Personaggi | Integrating With HubSpot I Practicum', data });
    } catch (error) {
        console.error(error);
    }
});

app.get('/update-cobj', (req, res) => {
    res.render('updates', { title: 'Update Custom Object Form | Integrating With HubSpot I Practicum' });
});

app.post('/update-cobj', async (req, res) => {
    const newCompany = {
        properties: {
            name: req.body.name,
            classe: req.body.classe,
            livello: req.body.livello,
            background: req.body.background
        }
    };

    const createUrl = 'https://api.hubapi.com/crm/v3/objects/companies';
    const headers = {
        Authorization: `Bearer ${PRIVATE_APP_ACCESS}`,
        'Content-Type': 'application/json'
    };

    try {
        await axios.post(createUrl, newCompany, { headers });
        res.redirect('/');
    } catch (error) {
        console.error(error);
    }
});


// * Localhost
app.listen(3000, () => console.log('Listening on http://localhost:3000'));