import './Navbar.css';

export function Navbar() {
  return (
    <nav className="navbar">
      <a href="/" className="navbar-logo">SMO</a>
      <div className="navbar-actions">
        <a href="/signin" className="btn btn-ghost">Sign In</a>
        <a href="/signup" className="btn btn-primary">Sign Up</a>
      </div>
    </nav>
  );
}
