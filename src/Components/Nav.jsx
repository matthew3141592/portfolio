import styles from "../Styles/Nav.module.css";
import { NavLink } from "react-router-dom";

function Nav() {
  return (
    <div className={styles.container}>
      <nav>
        <ul>
          <li className={styles.portfolio}>Marlon</li>
          <li>
            <NavLink
              to="/home"
              className={({ isActive }) => (isActive ? styles.activeLink : "")}
            >
              Home
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/szolgáltatások"
              className={({ isActive }) => (isActive ? styles.activeLink : "")}
            >
              Szolgáltatások
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/work"
              className={({ isActive }) => (isActive ? styles.activeLink : "")}
            >
              Work
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/kapcsolat"
              className={({ isActive }) => (isActive ? styles.activeLink : "")}
            >
              Kapcsolat
            </NavLink>
          </li>
        </ul>
      </nav>
    </div>
  );
}

export default Nav;
