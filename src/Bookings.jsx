import React, { useState, useEffect } from "react";

function Bookings() {

  const [bookings, setBookings] = useState([]);
  const API = process.env.REACT_APP_API_URL || "http://localhost:5000";

  const loadBookings = async () => {
    try {
      const response = await fetch(`${API}/bookings`);
      const data = await response.json();
      setBookings(data);
    } catch (error) {
      console.error("Erreur chargement réservations:", error);
    }
  };

  useEffect(() => {
    loadBookings();
  }, []);

  return (
    <div>

      <h2>Liste des réservations</h2>

      <table border="1">
        <thead>
          <tr>
            <th>Passager</th>
            <th>Flight</th>
            <th>Départ</th>
            <th>Destination</th>
          </tr>
        </thead>

        <tbody>
          {bookings.map((b, index) => (
            <tr key={index}>
              <td>{b.name}</td>
              <td>{b.flight_number}</td>
              <td>{b.departure}</td>
              <td>{b.destination}</td>
            </tr>
          ))}
        </tbody>

      </table>

    </div>
  );
}

export default Bookings;