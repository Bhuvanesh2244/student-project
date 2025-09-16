const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const dbFile = path.join(__dirname, 'database.sqlite');
const db = new sqlite3.Database(dbFile);

// Initialize tables
const init = () => {
  db.serialize(() => {
    db.run(`
      CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        email TEXT UNIQUE NOT NULL,
        password TEXT NOT NULL,
        role TEXT NOT NULL CHECK(role IN ('admin','student'))
      )
    `);

    db.run(`
      CREATE TABLE IF NOT EXISTS students (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        user_id INTEGER NOT NULL,
        roll_number TEXT,
        course TEXT,
        extra TEXT,
        FOREIGN KEY(user_id) REFERENCES users(id)
      )
    `);

    // Create a default admin if not exists
    db.get("SELECT * FROM users WHERE role = 'admin' LIMIT 1", (err, row) => {
      if (err) return console.error(err);
      if (!row) {
        const bcrypt = require('bcryptjs');
        const adminPass = bcrypt.hashSync('admin123', 10);
        db.run(
          `INSERT INTO users (name,email,password,role) VALUES (?,?,?,?)`,
          ['Admin','admin@example.com', adminPass, 'admin']
        );
        console.log('Default admin created: admin@example.com / admin123');
      }
    });
  });
};

module.exports = { db, init };