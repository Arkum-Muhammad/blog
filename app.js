const express = require('express');
const app = express();

app.get('/', (req, res) => {
  res.send('Welcome to Express');
});

app.listen(4000, () => {
  console.log('Server running on port 4000');
});

const personsRouter = require('./routes/person');
app.use('/persons', personsRouter);

