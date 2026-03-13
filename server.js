const express = require("express");
const cors = require("cors");
const { Pool } = require("pg");

const app = express();

app.use(cors());
app.use(express.json());

/* ==============================
   DATABASE CONNECTION
================================ */

const pool = new Pool({
  user: "postgres",
  host: "localhost",
  database: "smartgds",
  password: "1234",
  port: 5432,
});

/* ==============================
   TEST ROUTE
================================ */

app.get("/", (req, res) => {
  res.send("Backend OK");
});

app.get("/test", (req, res) => {
  res.send("Route TEST OK");
});

/* ==============================
   PNR GENERATOR
================================ */

function generatePNR() {
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
  let pnr = "";

  for (let i = 0; i < 6; i++) {
    pnr += chars[Math.floor(Math.random() * chars.length)];
  }

  return pnr;
}


/* ==============================
   FLIGHTS
================================ */

// GET flights
app.get("/flights", async (req, res) => {

  try {

    const result = await pool.query(
      "SELECT * FROM flights ORDER BY id DESC"
    );

    res.json(result.rows);

  } catch (error) {

    console.log("ERROR FLIGHTS:", error);
    res.status(500).json({ error: "Database error" });

  }

});

// ADD flight
app.post("/flights", async (req, res) => {
  const { flightNumber, departure, destination } = req.body;

  const result = await pool.query(
    "INSERT INTO flights (flight_number, departure, destination) VALUES ($1,$2,$3) RETURNING *",
    [flightNumber, departure, destination]
  );

  res.json(result.rows[0]);
});

// DELETE flight
app.delete("/flights/:id", async (req, res) => {
  const { id } = req.params;

  await pool.query(
    "DELETE FROM flights WHERE id=$1",
    [id]
  );

  res.json({ message: "Flight deleted" });
});

/* ==============================
   PASSENGERS
================================ */

// GET passengers
app.get("/passengers", async (req, res) => {
  const result = await pool.query(
    "SELECT * FROM passengers ORDER BY id"
  );

  res.json(result.rows);
});

// ADD passenger
app.post("/passengers", async (req, res) => {
  const { name, passport } = req.body;

  const result = await pool.query(
    "INSERT INTO passengers (name, passport) VALUES ($1,$2) RETURNING *",
    [name, passport]
  );

  res.json(result.rows[0]);
});

// DELETE passenger
app.delete("/passengers/:id", async (req, res) => {
  const { id } = req.params;

  await pool.query(
    "DELETE FROM passengers WHERE id=$1",
    [id]
  );

  res.json({ message: "Passenger deleted" });
});

/* ==============================
   BOOKINGS (RESERVATIONS)
================================ */

// GET bookings
app.get("/bookings", async (req, res) => {

  const result = await pool.query(
    `SELECT
      bookings.pnr,
      passengers.name,
      flights.flight_number,
      flights.departure,
      flights.destination
     FROM bookings
     JOIN passengers ON bookings.passenger_id = passengers.id
     JOIN flights ON bookings.flight_id = flights.id`
  );

  res.json(result.rows);

});

// CREATE booking
app.post("/bookings", async (req, res) => {

  const { flight_id, passenger_id } = req.body;

  const pnr = generatePNR();

  const result = await pool.query(
    "INSERT INTO bookings (flight_id, passenger_id, pnr) VALUES ($1,$2,$3) RETURNING *",
    [flight_id, passenger_id, pnr]
  );

  res.json(result.rows[0]);

});

/* ==============================
   SEARCH BOOKING BY PNR
================================ */

app.get("/booking/:pnr", async (req, res) => {

  const { pnr } = req.params;

  const result = await pool.query(
    `SELECT
      bookings.pnr,
      passengers.name,
      flights.flight_number,
      flights.departure,
      flights.destination
     FROM bookings
     JOIN passengers ON bookings.passenger_id = passengers.id
     JOIN flights ON bookings.flight_id = flights.id
     WHERE bookings.pnr = $1`,
    [pnr]
  );

  res.json(result.rows);

});

/* ==============================
   START SERVER
================================ */

app.listen(5000, () => {
  console.log("Backend lancé sur http://localhost:5000");
});