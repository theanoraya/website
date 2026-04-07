import { Link } from 'react-router-dom';
import './Navbar.css';

export default function Navbar() {
  return (
    <nav className="navbar">
      <Link to="/" className="logo">ANORAYA</Link>
      <div className="nav-links">
        <Link to="/products">Products</Link>
        <Link to="/build">Build with us</Link>
        <Link to="/collaborate">Collaborate</Link>
      </div>
    </nav>
  );
}
