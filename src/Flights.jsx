import React, { useState, useEffect } from "react";

function Flights() {

  const [flights, setFlights] = useState([]);
  const [flightNumber, setFlightNumber] = useState("");
  const [departure, setDeparture] = useState("");
  const [destination, setDestination] = useState("");

  const API = process.env.REACT_APP_API_URL || "http://localhost:5000";

  // Charger les vols
  const loadFlights = async () => {
    try {
      const response = await fetch(`${API}/flights`);
      const data = await response.json();
      setFlights(data);
    } catch (error) {
      console.error("Erreur chargement vols:", error);
    }
  };

  useEffect(() => {
    loadFlights();
  }, []);

  // Ajouter un vol
  const handleAddFlight = async () => {

    if (!flightNumber || !departure || !destination) return;

    try {
      await fetch(`${API}/flights`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          flightNumber,
          departure,
          destination
        })
      });

      setFlightNumber("");
      setDeparture("");
      setDestination("");

      loadFlights();

    } catch (error) {
      console.error("Erreur ajout vol:", error);
    }
  };

  // Supprimer un vol
  const deleteFlight = async (id) => {
    try {
      await fetch(`${API}/flights/${id}`, {
        method: "DELETE"
      });

      loadFlights();

    } catch (error) {
      console.error("Erreur suppression vol:", error);
    }
  };

  return (
    <div>

      <h2>Ajouter un vol</h2>

      <input
        placeholder="Numéro du vol"
        value={flightNumber}
        onChange={(e) => setFlightNumber(e.target.value)}
      />

      <input
        placeholder="Départ"
        value={departure}
        onChange={(e) => setDeparture(e.target.value)}
      />

      <input
        placeholder="Destination"
        value={destination}
        onChange={(e) => setDestination(e.target.value)}
      />

      <button onClick={handleAddFlight}>
        Ajouter
      </button>

      <h2>Liste des vols</h2>

      <table border="1">

        <thead>
          <tr>
            <th>Vol</th>
            <th>Départ</th>
            <th>Destination</th>
            <th>Action</th>
          </tr>
        </thead>

       <tbody>
{flights.map((f) => (

<tr key={f.id}>
<td>{f.flight_number}</td>
<td>{f.departure}</td>
<td>{f.destination}</td>

<td>

<button onClick={() => bookFlight(f.id)}>
BOOK
</button>

<button onClick={() => deleteFlight(f.id)}>
Supprimer
</button>

</td>

</tr>

))}
</tbody>

    </div>
  );
}

export default Flights;