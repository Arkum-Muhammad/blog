const express = require('express');
const router = express.Router();
const db = require('../database');

router.get('/all', async (req, res) => {
  const persons = await db.Person.findAll();
  res.json(persons);
});

router.post('/', async (req, res) => {
  const person = await db.Person.create({ name: req.body.name });
  res.json(person);
});

module.exports = router;
