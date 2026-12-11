
import { Link } from "react-router-dom";
import "./Auth.css";

function Login() {
  return (
    <div className="auth-page">
      <div className="auth-brand">
        <Link to="/" className="brand">
          <span className="brand-icon">D</span>
          DevMatch<span className="brand-dot">.</span>
        </Link>
      </div>

      <div className="auth-container">
        <div className="auth-heading">
          <span className="eyebrow">WELCOME BACK</span>
          <h1>Good to see you<span>.</span></h1>
          <p>Log in to continue building something great.</p>
        </div>

        <form className="auth-form" onSubmit={(event) => event.preventDefault()}>
          <label htmlFor="email">Email address</label>
          <input
            id="email"
            type="email"
            placeholder="you@example.com"
            required
          />

          <label htmlFor="password">Password</label>
          <input
            id="password"
            type="password"
            placeholder="Enter your password"
            required
          />

          <button type="submit" className="auth-submit">
            Log in <span>→</span>
          </button>
        </form>

        <p className="auth-switch">
          Don't have an account? <Link to="/register">Create one</Link>
        </p>

        <Link to="/" className="back-home">← Back to homepage</Link>
      </div>
    </div>
  );
}

export default Login;
