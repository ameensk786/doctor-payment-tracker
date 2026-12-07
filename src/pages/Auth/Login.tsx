
import { useState } from "react";
import { Eye, EyeOff, LockKeyhole, Mail } from "lucide-react";
import "./Auth.css";

interface LoginProps {
  onLogin: () => void;
  onSignup: () => void;
}

const Login = ({ onLogin, onSignup }: LoginProps) => {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!email.trim() || !password.trim()) return;

    // Frontend demo login only
    onLogin();
  };

  return (
    <div className="auth-page">
      {/* <div className="auth-brand">
        <div className="auth-logo">
          <LockKeyhole size={25} />
        </div>
        <h2>Doctor Payment Tracker</h2>
        <p>Manage your clinic payments with confidence.</p>
      </div> */}

      <div className="auth-card">
        <div className="auth-card-heading">
          <h1>Welcome back</h1>
          <p>Sign in to access your account</p>
        </div>

        <form onSubmit={handleLogin}   autoComplete="off"
>
          <div className="auth-form-group">
            <label>Email Address</label>
            <div className="auth-input-wrapper">
              <Mail size={18} />
              <input
                type="email"
                  autoComplete="off"

                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="auth-form-group">
            <label>Password</label>
            <div className="auth-input-wrapper">
              <LockKeyhole size={18} />
              <input
                type={showPassword ? "text" : "password"}
                autoComplete="new-password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <button
                type="button"
                className="password-toggle"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          <div className="auth-options">
            <label>
              <input type="checkbox" />
              Remember me
            </label>
            <a href="#forgot-password">Forgot password?</a>
          </div>

          <button type="submit" className="auth-submit-btn">
            Sign In
          </button>
        </form>

        <p className="auth-switch">
          Don't have an account?{" "}
          <button type="button" onClick={onSignup}>
            Sign Up
          </button>
        </p>
      </div>

      <p className="auth-footer">
        © 2026 Doctor Payment Tracker. All rights reserved.
      </p>
    </div>
  );
};

export default Login;
