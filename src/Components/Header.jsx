import { useState } from "react";
import { Link } from "react-router-dom";
import "../Styles/header.css";
function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const openSidebar = () => setIsOpen(true);
  const closeSidebar = () => setIsOpen(false);
  // const toggleSidebar = () => setIsOpen(prev => !prev);
  const headerStyle = {
    position: "sticky",
    top: "0",
  };
  return (
    <div className={"headerContainer"} style={headerStyle}>
      <button
        id="openSidebarButton"
        type="button"
        onClick={openSidebar}
        aria-label="Open navigation"
        aria-expanded={isOpen}
      >
        <img
          src="/Images/openMenu.svg"
          alt="menu open"
          height={40}
          width={40}
        />
      </button>
      <nav className={isOpen ? "show" : "hide"} aria-hidden={!isOpen}>
        <ul>
          <li>
            <button
              id="closeSidebarButton"
              type="button"
              onClick={closeSidebar}
              aria-label="Close navigation"
            >
              <img
                src="/Images/closeMenu.svg"
                alt="menu open"
                height="40px"
                width="40px"
              />
            </button>
          </li>
          <li className="homeLi">
            <Link to="/home" onClick={closeSidebar} className="activeLink">
              Home
            </Link>
          </li>
          <li>
            <a href="#about">About</a>
          </li>
          <li>
            <Link to="/features" onClick={closeSidebar}>
              Features
            </Link>
          </li>
          <li>
            <a href="#pricing">Pricing</a>
          </li>
          <li>
            <Link to="/signup" className="accentLink" onClick={closeSidebar}>
              Sign Up
            </Link>
          </li>
        </ul>
      </nav>
      <div
        id="overlay"
        onClick={closeSidebar}
        aria-hidden={!isOpen}
        className={isOpen ? "show" : "hide"}
      ></div>
    </div>
  );
}

export default Header;
