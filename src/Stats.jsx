function Stats({ totalFlights, totalBookings, totalExpenses }) {
  return (
    <div className="stats">
      <div className="card">
        <h3>✈️ Vols</h3>
        <p>{totalFlights}</p>
      </div>

      <div className="card">
        <h3>📦 Réservations</h3>
        <p>{totalBookings}</p>
      </div>

      <div className="card">
        <h3>💰 Dépenses</h3>
        <p>{totalExpenses} €</p>
      </div>
    </div>
  );
}

export default Stats;