const express = require("express");
const sqlite3 = require("sqlite3").verbose();
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static("public"));

// Connect to SQLite database
const db = new sqlite3.Database("./database.db");

// Create events table if it doesn't exist
db.run(`
  CREATE TABLE IF NOT EXISTS events (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    date TEXT,
    text TEXT
  )
`);

// Get all events
app.get("/events", (req, res) => {
  db.all("SELECT * FROM events", (err, rows) => {
    res.json(rows);
  });
});

// Add a new event
app.post("/events", (req, res) => {
  const { date, text } = req.body;
  db.run("INSERT INTO events (date, text) VALUES (?, ?)", [date, text], () => {
    res.json({ success: true });
  });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
