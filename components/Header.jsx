import { Link, NavLink } from "react-router-dom";

import clsx from "clsx";

import loginAvatar from "/assets/images/avatar-icon.png";

export default function Header(props) {
  function fakeLogout() {
    props.setAuth(null);
    localStorage.removeItem("loggedin");
    localStorage.removeItem("name");
    localStorage.removeItem("userId");
  }

  return (
    <header>
      <Link className="site-logo" to="/">
        #VanLife
      </Link>
      <nav>
        <NavLink
          to="/host"
          className={({ isActive }) => (isActive ? "active-link" : null)}
        >
          Host
        </NavLink>
        <NavLink
          to="/about"
          className={({ isActive }) => (isActive ? "active-link" : null)}
        >
          About
        </NavLink>
        <NavLink
          to="/vans"
          className={({ isActive }) => (isActive ? "active-link" : null)}
        >
          Vans
        </NavLink>
        <Link to="login" className="login-link">
          <img
            src={loginAvatar}
            className={clsx("login-icon", props.auth && "logged-in")}
          />
        </Link>
        <button className="temp-logout" onClick={fakeLogout}>
          X
        </button>
      </nav>
    </header>
  );
}
