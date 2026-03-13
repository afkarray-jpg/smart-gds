import React from "react";

function Dashboard({ flights, passengers, bookings }) {

  return (
    <div style={{ padding: 20 }}>

      <h1>SMART GDS</h1>

      <h2>FLIGHTS</h2>
      <table border="1" width="100%">
        <thead>
          <tr>
            <th>Flight</th>
            <th>Departure</th>
            <th>Destination</th>
          </tr>
        </thead>

        <tbody>
          {flights.map(f => (
            <tr key={f.id}>
              <td>{f.flight_number}</td>
              <td>{f.departure}</td>
              <td>{f.destination}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <h2>PASSENGERS</h2>
      <table border="1" width="100%">
        <thead>
          <tr>
            <th>Name</th>
            <th>Passport</th>
          </tr>
        </thead>

        <tbody>
          {passengers.map(p => (
            <tr key={p.id}>
              <td>{p.name}</td>
              <td>{p.passport}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <h2>BOOKINGS</h2>
      <table border="1" width="100%">
        <thead>
          <tr>
            <th>Passenger</th>
            <th>Flight</th>
            <th>From</th>
            <th>To</th>
          </tr>
        </thead>

        <tbody>
          {bookings.map((b, i) => (
            <tr key={i}>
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

export default Dashboard;