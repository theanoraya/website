import { Link } from 'react-router-dom';
import { LayoutGrid, Cpu, Users } from 'lucide-react';
import './Navbar.css';

export default function Navbar() {
  return (
    <nav className="navbar">
      <Link to="/" className="logo">ANORAYA</Link>
      <div className="nav-links">
        <Link to="/products" className="nav-item">
          <LayoutGrid size={18} />
          <span>Products</span>
        </Link>
        <Link to="/build" className="nav-item">
          <Cpu size={18} />
          <span>Build with us</span>
        </Link>
        <Link to="/collaborate" className="nav-item">
          <Users size={18} />
          <span>Collaborate</span>
        </Link>
      </div>
    </nav>
  );
}
