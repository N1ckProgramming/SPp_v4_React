import { useState } from "react";
import { UserContext } from "../userContext";
import { Link } from "react-router-dom";
import style from "./header.module.css";

function Header(props) {
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

  return (
    <>
      <div className={style.gap}></div>
      <header className={style.header}>
        <button onClick={toggleMenu} className={style.menuButton}>
          {menuOpen ? "Close Menu" : "Open Menu"}
        </button>
        {menuOpen && (
          <nav className={style.nav}>
            <ul>
              <li>
                <Link to="/">Home</Link>
              </li>
              <UserContext.Consumer>
                {(context) =>
                  context.user ? (
                    <>
                      <li>
                        <Link to="/publish">Publish</Link>
                      </li>
                      <li>
                        <Link to="/profile">Profile</Link>
                      </li>
                      <li>
                        <Link to="/logout">Logout</Link>
                      </li>
                    </>
                  ) : (
                    <>
                      <li>
                        <Link to="/login">Login</Link>
                      </li>
                      <li>
                        <Link to="/register">Register</Link>
                      </li>
                    </>
                  )
                }
              </UserContext.Consumer>
            </ul>
          </nav>
        )}
      </header>
    </>
  );
}

export default Header;
