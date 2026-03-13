import React from "react";

function Login({
  email,
  setEmail,
  password,
  setPassword,
  handleLogin,
  message,
  isLoadingLogin,
}) {
  return (
    <div style={{ padding: 30 }}>
      <h1>SMART GDS</h1>

      <input
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <br /><br />

      <input
        type="password"
        placeholder="Mot de passe"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <br /><br />

      <button onClick={handleLogin} disabled={isLoadingLogin}>
        {isLoadingLogin ? "Connexion..." : "Se connecter"}
      </button>

      <p>{message}</p>
    </div>
  );
}

export default Login;