const express = require("express");
const cors = require("cors");
const mysql = require("mysql2");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// MySQL Connection
const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "Spiderman@17", // 🔴 change this
  database: "vehicleDB"
});

db.connect(err => {
  if (err) {
    console.error("Database connection failed:", err);
    return;
  }
  console.log("Connected to MySQL ✅");
});

// Test route
app.get("/", (req, res) => {
  res.send("Server running 🚗");
});

// 🔹 POST API → Insert Data
app.post("/data", (req, res) => {
  const { speed, fuel, temperature } = req.body;

  const query = `
    INSERT INTO vehicle_data (speed, fuel, temperature)
    VALUES (?, ?, ?)
  `;

  db.query(query, [speed, fuel, temperature], (err, result) => {
    if (err) {
      console.error(err);
      return res.status(500).send("Error inserting data");
    }
    res.send("Data inserted successfully");
  });
});

// 🔹 GET API → Fetch Latest Data
app.get("/data", (req, res) => {
  const query = `
    SELECT * FROM vehicle_data
    ORDER BY created_at DESC
    LIMIT 10
  `;

  db.query(query, (err, result) => {
    if (err) {
      console.error(err);
      return res.status(500).send("Error fetching data");
    }
    res.json(result);
  });
});

// 🔹 Data Simulation (Auto Insert Every 3 sec)
setInterval(() => {
  const speed = Math.floor(Math.random() * 120);
  const fuel = Math.floor(Math.random() * 100);
  const temperature = Math.floor(Math.random() * 120);

  const query = `
    INSERT INTO vehicle_data (speed, fuel, temperature)
    VALUES (?, ?, ?)
  `;

  db.query(query, [speed, fuel, temperature], (err) => {
    if (err) {
      console.error("Simulation insert error:", err);
    } else {
      console.log("Simulated data inserted 🚗");
    }
  });
}, 3000);

// Start Server
app.listen(5000, () => {
  console.log("Server started on port 5000 🚀");
});