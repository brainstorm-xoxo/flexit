import { NavLink } from 'react-router-dom';
import { Home, Search, PlusSquare, Gift, User } from 'lucide-react';
import './Navigation.css';

function Navigation() {
  return (
    <nav className="bottom-nav glass">
      <NavLink to="/" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
        <Home size={26} strokeWidth={2} className="nav-icon" />
      </NavLink>
      <NavLink to="/explore" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
        <Search size={26} strokeWidth={2} className="nav-icon" />
      </NavLink>
      <NavLink to="/create" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
        <PlusSquare size={26} strokeWidth={2} className="nav-icon" />
      </NavLink>
      <NavLink to="/rewards" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
        <Gift size={26} strokeWidth={2} className="nav-icon" />
      </NavLink>
      <NavLink to="/profile" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
        <User size={26} strokeWidth={2} className="nav-icon" />
      </NavLink>
    </nav>
  );
}

export default Navigation;
