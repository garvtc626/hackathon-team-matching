
import { Link } from "react-router-dom";
import "./Auth.css";

function Register() {
  return (
    <div className="auth-page">
      <div className="auth-brand">
        <Link to="/" className="brand">
          <span className="brand-icon">D</span>
          DevMatch<span className="brand-dot">.</span>
        </Link>
      </div>

      <div className="auth-container register-container">
        <div className="auth-heading">
          <span className="eyebrow">JOIN THE COMMUNITY</span>
          <h1>Build your <span>team.</span></h1>
          <p>Create your developer account and find people to build with.</p>
        </div>

        <form className="auth-form" onSubmit={(event) => event.preventDefault()}>
          <label htmlFor="name">Full name</label>
          <input
            id="name"
            type="text"
            placeholder="Your full name"
            required
          />

          <label htmlFor="register-email">Email address</label>
          <input
            id="register-email"
            type="email"
            placeholder="you@example.com"
            required
          />

          <label htmlFor="role">I am a</label>
          <select id="role" defaultValue="" required>
            <option value="" disabled>Select your role</option>
            <option value="student">Student</option>
            <option value="developer">Developer</option>
            <option value="designer">Designer</option>
          </select>

          <label htmlFor="register-password">Password</label>
          <input
            id="register-password"
            type="password"
            placeholder="Create a password"
            minLength={8}
            required
          />

          <button type="submit" className="auth-submit">
            Create account <span>→</span>
          </button>
        </form>

        <p className="auth-switch">
          Already have an account? <Link to="/login">Log in</Link>
        </p>

        <Link to="/" className="back-home">← Back to homepage</Link>
      </div>
    </div>
  );
}

export default Register;
