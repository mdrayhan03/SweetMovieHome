import { NavLink, useLocation } from "react-router-dom";
import { Search } from "react-bootstrap-icons";

import logo from "../assets/react.svg";
import "./Header.css";

const Header = ({ isSearch, onSearchClick }: any) => {
  const location = useLocation() ;
  const isActive = (path: any) => location.pathname === path ;

  return (
    <>
      <nav className="navbar navbar-expand-lg bg-body-tertiary p-3 c-nav">
        <div className="container-fluid">
          <NavLink className="navbar-brand d-flex gap-2" to="/">
            <img src={logo} alt="" />
            <span className="c-nav-title">Sweet Movie Home</span>
          </NavLink>
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
            aria-controls="navbarNav"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav">
              <li className={`nav-item ${isSearch && "active"}`}>
                <a
                  className="nav-link"
                  aria-current="page"
                  style={{ cursor: "pointer" }}
                  onClick={(e) => {
                    e.preventDefault(); // Prevents the page from scrolling up
                    onSearchClick();
                  }}
                >
                  <Search />
                </a>
              </li>
              <li className={`nav-item ${isActive("/") && 'active'}`}>
                <NavLink className="nav-link" aria-current="page" to="/">
                  Home
                </NavLink>
              </li>
              <li className={`nav-item ${isActive("/movies") && 'active'}`}>
                <NavLink className="nav-link" to="/movies">
                  Movies
                </NavLink>
              </li>
              <li className={`nav-item ${isActive("/upload") && 'active'}`}>
                <NavLink className="nav-link" to="/upload">
                  Upload
                </NavLink>
              </li>
              <li className={`nav-item ${isActive("/about") && 'active'}`}>
                <NavLink className="nav-link" to="/about">
                  About
                </NavLink>
              </li>
            </ul>
          </div>
        </div>
      </nav>
    </>
  );
};

export default Header;
