import './Auth.css';

export function SignUp() {
  return (
    <div className="auth-page">
      <form className="auth-form">
        <h1>Sign Up</h1>
        <div className="field">
          <label htmlFor="username">Username</label>
          <input id="username" type="text" placeholder="johndoe" />
        </div>
        <div className="field">
          <label htmlFor="email">Email</label>
          <input id="email" type="email" placeholder="you@example.com" />
        </div>
        <div className="field">
          <label htmlFor="password">Password</label>
          <input id="password" type="password" placeholder="••••••••" />
        </div>
        <button type="submit" className="btn-submit">Sign Up</button>
        <p className="auth-switch">
          Already have an account? <a href="/signin">Sign In</a>
        </p>
      </form>
    </div>
  );
}
