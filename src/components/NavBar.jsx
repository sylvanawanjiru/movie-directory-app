import { NavLink } from 'react-router-dom';

function NavBar() {
  return (
    <nav className="navbar">
      <div className="nav-brand">🎬 Movie Directory</div>
      <ul className="nav-links">
        <li>
          <NavLink 
            to="/directors" 
            className={({ isActive }) => isActive ? 'active' : ''}
          >
            Directors
          </NavLink>
        </li>
      </ul>
    </nav>
  );
}

export default NavBar;