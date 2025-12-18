import { NavLink, Link } from "react-router-dom";
import CartWidget from "./CartWidget";

function NavBar() {
  return (
    <header className="navbar">
      <div className="brand">
        <h1>
          <Link to="/" style={{ color: "white", textDecoration: "none" }}>
            Mi Tienda React
          </Link>
        </h1>
        <small>Entrega 2 - React Router</small>
      </div>

      <ul className="nav-links">
        <li>
          <NavLink to="/category/cascos" className={({ isActive }) => (isActive ? "active" : "")}>
            Cascos
          </NavLink>
        </li>
        <li>
          <NavLink to="/category/guantes" className={({ isActive }) => (isActive ? "active" : "")}>
            Guantes
          </NavLink>
        </li>
        <li>
          <NavLink to="/category/calzado" className={({ isActive }) => (isActive ? "active" : "")}>
            Calzado
          </NavLink>
        </li>
      </ul>

      <CartWidget />
    </header>
  );
}

export default NavBar;
