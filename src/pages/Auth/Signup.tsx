
import { useState } from "react";

interface SignupProps {
  onBackToLogin: () => void;
}

const Signup = ({ onBackToLogin }: SignupProps) => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");

  const handleSignup = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");

    if (password !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    if (password.length < 6) {
      setError("Password must contain at least 6 characters");
      return;
    }

    // Demo only: no account is created without a backend.
    alert("Demo signup successful. Please sign in.");
    onBackToLogin();
  };

  return (
    <div className="auth-page auth-signup-page">
      <div className="auth-card">
        <div className="auth-brand">
          <h1>Create Account</h1>
          <p>Register for Doctor Payment Tracker</p>
        </div>

        <form className="auth-form" onSubmit={handleSignup} autoComplete="off" > 
          <div>
            <label>Full Name</label>
            <input
              type="text"
              placeholder="Enter your full name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

          <div>
            <label>Email Address</label>
            <input
              type="email"
              autoComplete="off"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div>
            <label>Password</label>
            <input
              type="password"
              autoComplete="new-password"
              placeholder="Create password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <div>
            <label>Confirm Password</label>
            <input
              type="password"
              placeholder="Confirm password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
            />
          </div>

          {error && <p className="auth-error">{error}</p>}

          <button type="submit" className="auth-submit">
            Create Account
          </button>
        </form>

        <div className="auth-switch">
          Already have an account?
          <button type="button" onClick={onBackToLogin}>
            Sign In
          </button>
        </div>
      </div>
    </div>
  );
};

export default Signup;
