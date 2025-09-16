// backend/routes/student.js
const express = require('express');
const router = express.Router();
const { db } = require('../database'); // adjust if your database.js path is different

// GET all students
router.get('/', (req, res) => {
  db.all('SELECT * FROM students', [], (err, rows) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json(rows);
  });
});

// GET a student by ID
router.get('/:id', (req, res) => {
  const { id } = req.params;
  db.get('SELECT * FROM students WHERE id = ?', [id], (err, row) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json(row);
  });
});

// Add a student
router.post('/', (req, res) => {
  const { user_id, roll_number, course, extra } = req.body;
  db.run(
    `INSERT INTO students (user_id, roll_number, course, extra) VALUES (?,?,?,?)`,
    [user_id, roll_number, course, extra],
    function (err) {
      if (err) {
        return res.status(500).json({ error: err.message });
      }
      res.json({ id: this.lastID });
    }
  );
});


module.exports = router;
