import { registerUser } from "../services/auth";

import { useState } from "react";
import "../styles/Register.css";

function Register() {
  const [email, setEmail] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [repeatPassword, setRepeatPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showRepeatPassword, setShowRepeatPassword] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  


  
async function handleRegister(e) {
  e.preventDefault();

  setError("");
  setSuccess("");

  if (!email || !username || !password || !repeatPassword) {
    setError("Molimo ispunite sva polja.");
    return;
  }

  if (!email.includes("@") || !email.includes(".")) {
    setError("Unesite ispravnu e-mail adresu.");
    return;
  }

  if (username.length < 3) {
    setError("Korisničko ime mora imati najmanje 3 znaka.");
    return;
  }

  if (
    password.length < 8 ||
    !/[A-Z]/.test(password) ||
    !/[a-z]/.test(password) ||
    !/[0-9]/.test(password) ||
    !/[^A-Za-z0-9]/.test(password)
  ) {
    setError("Lozinka mora imati najmanje 8 znakova, veliko i malo slovo, broj i poseban znak.");
    return;
  }

  if (password !== repeatPassword) {
    setError("Lozinke se ne podudaraju.");
    return;
  }

  try {
    await registerUser({
      email,
      username,
      password
    });

    setSuccess("Registracija je uspješna!");
  } catch (error) {
    setError(error.message);
  }
}


  return (
    <div className="register-container">
      <form className="register-form" onSubmit={handleRegister} noValidate>
        <h1>GymTracker</h1>
        <h2>Registracija</h2>

        <label>E-mail adresa</label>
        <input
          type="email"
          placeholder="Unesite e-mail"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <label>Korisničko ime</label>
        <input
          type="text"
          placeholder="Unesite korisničko ime"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />

        <label>Lozinka</label>
<div className="password-container">
  <input
    type={showPassword ? "text" : "password"}
    placeholder="Unesite lozinku"
    value={password}
    onChange={(e) => setPassword(e.target.value)}
  />

  <button
    type="button"
    className="show-password"
    onClick={() => setShowPassword(!showPassword)}
  >
    {showPassword ? "Sakrij" : "Prikaži"}
  </button>
</div>


        
<label>Ponovite lozinku</label>
<div className="password-container">
  <input
    type={showRepeatPassword ? "text" : "password"}
    placeholder="Ponovite lozinku"
    value={repeatPassword}
    onChange={(e) => setRepeatPassword(e.target.value)}
  />

  <button
    type="button"
    className="show-password"
    onClick={() => setShowRepeatPassword(!showRepeatPassword)}
  >
    {showRepeatPassword ? "Sakrij" : "Prikaži"}
  </button>
</div>


        {error && <p className="error">{error}</p>}
        {success && <p className="success">{success}</p>}

        <button type="submit">Registriraj se</button>
      </form>
    </div>
  );
}

export default Register;
