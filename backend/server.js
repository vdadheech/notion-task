const express = require('express');
const { open } = require('sqlite');
const sqlite3 = require('sqlite3');
const cors = require('cors');
const { z } = require('zod');
const path = require('path');

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5000;
const DB_PATH = path.join(__dirname, 'database.sqlite');

// Validation Schema
const RegistrationSchema = z.object({
  fullName: z.string().min(2, "Name is too short"),
  email: z.string().email("Invalid email address"),
  contactNumber: z.string().min(10, "Contact number is too short"),
  college: z.string().min(2, "College name is required"),
  year: z.string(),
  reason: z.string().min(10, "Please provide a detailed reason"),
});

let db;

async function initDb() {
  db = await open({
    filename: DB_PATH,
    driver: sqlite3.Database
  });

  await db.exec(`
    CREATE TABLE IF NOT EXISTS registrations (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      fullName TEXT,
      email TEXT,
      contactNumber TEXT,
      college TEXT,
      year TEXT,
      reason TEXT,
      registrationDate DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);
}

// API Endpoints
app.post('/api/register', async (req, res) => {
  try {
    const data = RegistrationSchema.parse(req.body);
    
    const result = await db.run(
      `INSERT INTO registrations (fullName, email, contactNumber, college, year, reason) VALUES (?, ?, ?, ?, ?, ?)`,
      [data.fullName, data.email, data.contactNumber, data.college, data.year, data.reason]
    );

    res.status(201).json({ 
      success: true, 
      message: "Registration successful!",
      registrationId: result.lastID 
    });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ success: false, errors: error.errors });
    }
    res.status(500).json({ success: false, message: "Internal server error" });
  }
});

app.get('/api/registrations', async (req, res) => {
  try {
    const registrations = await db.all('SELECT * FROM registrations ORDER BY registrationDate DESC');
    res.json({ success: true, data: registrations });
  } catch (error) {
    res.status(500).json({ success: false, message: "Internal server error" });
  }
});

initDb().then(() => {
  app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
});
