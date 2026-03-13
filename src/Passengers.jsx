import React, { useState, useEffect } from "react";

function Passengers() {

  const [passengers, setPassengers] = useState([]);
  const [name, setName] = useState("");
  const [passport, setPassport] = useState("");

  const API = process.env.REACT_APP_API_URL || "http://localhost:5000";

  const loadPassengers = async () => {
    try {
      const res = await fetch(`${API}/passengers`);
      const data = await res.json();
      setPassengers(data);
    } catch (error) {
      console.error("Erreur chargement passagers:", error);
    }
  };

  useEffect(() => {
    loadPassengers();
  }, []);

  const addPassenger = async () => {

    if (!name || !passport) return;

    try {

      await fetch(`${API}/passengers`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          name,
          passport
        })
      });

      setName("");
      setPassport("");

      loadPassengers();

    } catch (error) {
      console.error("Erreur ajout passager:", error);
    }

  };

  const deletePassenger = async (id) => {
    try {

      await fetch(`${API}/passengers/${id}`, {
        method: "DELETE"
      });

      loadPassengers();

    } catch (error) {
      console.error("Erreur suppression passager:", error);
    }
  };

  return (
    <div>

      <h2>Ajouter un passager</h2>

      <input
        placeholder="Nom"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <input
        placeholder="Passeport"
        value={passport}
        onChange={(e) => setPassport(e.target.value)}
      />

      <button onClick={addPassenger}>
        Ajouter
      </button>

      <h2>Liste des passagers</h2>

      <table border="1">
        <thead>
          <tr>
            <th>Nom</th>
            <th>Passeport</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {passengers.map((p) => (
            <tr key={p.id}>
              <td>{p.name}</td>
              <td>{p.passport}</td>
              <td>
                <button onClick={() => deletePassenger(p.id)}>
                  Supprimer
                </button>
              </td>
            </tr>
          ))}
        </tbody>

      </table>

    </div>
  );
}

export default Passengers;