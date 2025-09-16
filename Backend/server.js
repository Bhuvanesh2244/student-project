const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const { db, init } = require('./database');

const app = express();

app.use(cors());
app.use(bodyParser.json());

// init DB
init();

// routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/student', require('./routes/student'));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});