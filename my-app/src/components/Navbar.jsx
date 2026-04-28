import { Link } from "react-router-dom";

function Navbar() {
  return (
    <div className="navbar">
      <div className="logo">🛡️ ElectionGuard</div>

      <div className="nav-links">
        <Link to="/">Live Map</Link>
        <Link to="/">Incidents</Link>
        <Link to="/">Data Portal</Link>
        <Link to="/signin">Sign In</Link>
        <Link to="/signup">
          <button className="btn-primary">Join the Network</button>
        </Link>
      </div>
    </div>
  );
}

export default Navbar;