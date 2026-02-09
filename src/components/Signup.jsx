import { useState } from "react";

export default function Signup() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState("");
  const [passwordStrength, setPasswordStrength] = useState(""); // password strength feedback

  // Validate each field
  const validateField = (field, value) => {
    let newErrors = { ...errors };

    switch (field) {
      case "username":
        newErrors.username =
          value.length < 4 ? "Username must be at least 4 characters" : "";
        break;
      case "email":
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        newErrors.email = !emailRegex.test(value) ? "Invalid email address" : "";
        break;
      case "password":
        newErrors.password =
          value.length < 6 ? "Password must be at least 6 characters" : "";
        if (confirmPassword && value !== confirmPassword) {
          newErrors.confirmPassword = "Passwords do not match";
        } else {
          newErrors.confirmPassword = "";
        }
        checkPasswordStrength(value);
        break;
      case "confirmPassword":
        newErrors.confirmPassword =
          value !== password ? "Passwords do not match" : "";
        break;
      default:
        break;
    }

    setErrors(newErrors);
  };

  // Check password strength
  const checkPasswordStrength = (pwd) => {
    let strength = "Weak";
    const hasUpper = /[A-Z]/.test(pwd);
    const hasSpecial = /[!@#$%^&*(),.?":{}|<>]/.test(pwd);

    if (pwd.length >= 6 && hasUpper && hasSpecial) strength = "Strong";
    else if (pwd.length >= 6 && (hasUpper || hasSpecial)) strength = "Medium";

    setPasswordStrength(strength);
  };

  // Handle form submission
  async function handleSubmit(e) {
    e.preventDefault();

    // Final validation before submit
    if (!username || !email || !password || !confirmPassword) {
      setMessage("All fields are required");
      return;
    }

    if (Object.values(errors).some((err) => err)) {
      setMessage("Please fix the errors before submitting");
      return;
    }

    try {
      const res = await fetch("http://localhost:3000/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, email, password }),
      });
      const data = await res.json();
      setMessage(data.message);
    } catch (err) {
      setMessage("Error connecting to server");
    }
  }

  return (
    <div className="signup-container">
      <h2 className="signup-title">Sign Up</h2>
      <form className="signup-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <input
            type="text"
            placeholder="Username"
            className="input-field"
            value={username}
            onChange={(e) => {
              setUsername(e.target.value);
              validateField("username", e.target.value);
            }}
          />
          {errors.username && <p className="error">{errors.username}</p>}
        </div>

        <div className="form-group">
          <input
            type="email"
            placeholder="Email"
            className="input-field"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              validateField("email", e.target.value);
            }}
          />
          {errors.email && <p className="error">{errors.email}</p>}
        </div>

        <div className="form-group">
          <input
            type="password"
            placeholder="Password"
            className="input-field"
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              validateField("password", e.target.value);
            }}
          />
          {errors.password && <p className="error">{errors.password}</p>}
          {password && (
            <p className={`password-strength ${passwordStrength.toLowerCase()}`}>
              Password strength: {passwordStrength}
            </p>
          )}
        </div>

        <div className="form-group">
          <input
            type="password"
            placeholder="Confirm Password"
            className="input-field"
            value={confirmPassword}
            onChange={(e) => {
              setConfirmPassword(e.target.value);
              validateField("confirmPassword", e.target.value);
            }}
          />
          {errors.confirmPassword && (
            <p className="error">{errors.confirmPassword}</p>
          )}
        </div>

        <button type="submit" className="signup-btn">
          Sign Up
        </button>
      </form>

      {message && <p className="signup-message">{message}</p>}
    </div>
  );
}
