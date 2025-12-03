const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');

global.Member = require('./api/models/memberModel');
global.Plan = require('./api/models/planModel');
global.User = require('./api/models/userModel');
global.Planpt = require('./api/models/planptModel');

const routes = require('./api/routes/gymRoute');

mongoose.set('strictQuery', true);
mongoose.connect('mongodb://localhost:27017/gym-management');

const port = process.env.PORT || 3000;
const app = express();

app.use(cors());
app.use(bodyParser.urlencoded({extended: true}));
app.use(bodyParser.json());

// register API 
routes(app);

// 404 handler
app.use((req, res) =>{
    res.status(404).send({ url: `${req.originalUrl} not found`});
});

// listen 
app.listen(port, () => {
    console.log(`Server started on port ${port}`);
});
