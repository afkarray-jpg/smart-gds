import { useState, useEffect } from "react";
import Login from "./Login";
import Dashboard from "./Dashboard";
import Loader from "./Loader";
import "./App.css";
import Flights from "./Flights";
import Bookings from "./Bookings";
import Passengers from "./Passengers";

function App() {

  console.log("API URL:", process.env.REACT_APP_API_URL);

  // 🔐 Auth
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [message, setMessage] = useState("");
  const [isLoadingLogin, setIsLoadingLogin] = useState(false);
  

  // 📦 Data
  const [flights, setFlights] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [actionMessage, setActionMessage] = useState("");
  const [isLoadingAction, setIsLoadingAction] = useState(false);
  const [bookingFilter, setBookingFilter] = useState("");
  const [sortOrder, setSortOrder] = useState("asc");
  // 🔎 Search
  const [origin, setOrigin] = useState("");
  const [destination, setDestination] = useState("");
  const [date, setDate] = useState("");

  // 🔄 Session persistante
  useEffect(() => {
    const savedEmail = localStorage.getItem("userEmail");
    if (savedEmail) {
      setEmail(savedEmail);
      setIsLoggedIn(true);
      loadBookings(savedEmail);
    }
  }, []);

  // 🔐 LOGIN
  const handleLogin = async () => {
    if (isLoadingLogin) return;

    setIsLoadingLogin(true);
    setMessage("Connexion en cours...");

    try {
  const response = await fetch(`${process.env.REACT_APP_API_URL}/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (response.ok) {
        localStorage.setItem("userEmail", email);
        setIsLoggedIn(true);
        setMessage("✅ " + data.message);
        loadBookings(email);
      } else {
        setMessage("❌ " + data.message);
      }
    } catch {
      setMessage("❌ Backend indisponible");
    } finally {
      setIsLoadingLogin(false);
    }
  };

  // 📦 LOAD BOOKINGS
  const loadBookings = async (userEmail) => {
    try {
   const res = await fetch(
  `${process.env.REACT_APP_API_URL}/bookings?email=${userEmail}`
);
      if (!res.ok) return;
      const data = await res.json();
      setBookings(data);
    } catch {
      console.warn("Backend indisponible");
    }
  };

  // ✈️ SEARCH (mock)
const searchFlights = async () => {
  if (!origin || !destination || !date) {
    setActionMessage("❌ Veuillez remplir tous les champs");
    setTimeout(() => setActionMessage(""), 3000);
    return;
  }
const startTime = Date.now();
  setIsLoadingAction(true); // ← IMPORTANT

  try {
    const response = await fetch(
      `${process.env.REACT_APP_API_URL}/search-flights`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ origin, destination, date }),
      }
    );

    const data = await response.json();

    if (data.success) {
      setFlights(data.flights);
    }
  } catch {
    setActionMessage("❌ Erreur serveur");
  } finally {
  const elapsed = Date.now() - startTime;

  if (elapsed < 500) {
    await new Promise(resolve =>
      setTimeout(resolve, 500 - elapsed)
    );
  }

  setIsLoadingAction(false);
}
};

  // ✈️ BOOK
  const bookFlight = async (flight) => {
    if (!isLoggedIn || isLoadingAction) return;

    setIsLoadingAction(true);

    try {
      const res = await fetch(`${process.env.REACT_APP_API_URL}/book-flight`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userEmail: email, flight }),
      });

      const data = await res.json();
      setActionMessage(
        data.success ? "✅ " + data.message : "❌ " + data.message
      );

      if (data.success) {
        loadBookings(email);
        setFlights([]);
      }
window.scrollTo({ top: 0, behavior: "smooth" });
      setTimeout(() => setActionMessage(""), 3000);
    } catch {
      setActionMessage("❌ Erreur réservation");
    } finally {
      setIsLoadingAction(false);
    }
  };

  // ❌ CANCEL
  const cancelBooking = async (flightNumber) => {
    if (isLoadingAction) return;

    setIsLoadingAction(true);

    try {
      const res = await fetch(`${process.env.REACT_APP_API_URL}/cancel-booking`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userEmail: email, flightNumber }),
      });

      const data = await res.json();
      setActionMessage(
        data.success ? "🗑️ Réservation annulée" : "❌ Impossible d’annuler"
      );

      if (data.success) loadBookings(email);
      setTimeout(() => setActionMessage(""), 3000);
    } catch {
      setActionMessage("❌ Erreur serveur");
    } finally {
      setIsLoadingAction(false);
    }
  };

  // 🚪 LOGOUT
  const logout = () => {
    localStorage.removeItem("userEmail");
    setIsLoggedIn(false);
    setEmail("");
    setBookings([]);
    setFlights([]);
    setActionMessage("");
  };

  // 📊 Stats
  const totalFlights = flights.length;
  const totalBookings = bookings.length;
  const totalExpenses = bookings.reduce((s, b) => s + b.price, 0);

  // 🔀 RENDER
  if (!isLoggedIn) {
    return (
      <Login
        email={email}
        setEmail={setEmail}
        password={password}
        setPassword={setPassword}
        handleLogin={handleLogin}
        message={message}
        isLoadingLogin={isLoadingLogin}
        
      />
    );
  }

return (
  <>
    {isLoadingAction && <Loader />}

    <Flights
      email={email}
      flights={flights}
      bookings={bookings}
      searchFlights={searchFlights}
      bookFlight={bookFlight}
      cancelBooking={cancelBooking}
      actionMessage={actionMessage}
      isLoadingAction={isLoadingAction}
      origin={origin}
      setOrigin={setOrigin}
      destination={destination}
      setDestination={setDestination}
      date={date}
      setDate={setDate}
      totalFlights={totalFlights}
      totalBookings={totalBookings}
      totalExpenses={totalExpenses}
      logout={logout}
      bookingFilter={bookingFilter}
      setBookingFilter={setBookingFilter}
      sortOrder={sortOrder}
      setSortOrder={setSortOrder}
    />
<Bookings />

<Dashboard
  flights={flights}
  passengers={passengers}
  bookings={bookings}
/>

<Passengers />
  </>
);
}

export default App;