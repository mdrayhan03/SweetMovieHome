import { Search } from "react-bootstrap-icons";

import logo from "../assets/react.svg";
import "./Header.css";

const Header = ({ isSearch, onSearchClick }: any) => {
  return (
    <>
      <nav className="navbar navbar-expand-lg bg-body-tertiary p-3 c-nav">
        <div className="container-fluid">
          <a className="navbar-brand d-flex gap-2" href="#">
            <img src={logo} alt="" />
            <span className="c-nav-title">Sweet Movie Home</span>
          </a>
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
              <li className="nav-item active">
                <a className="nav-link" aria-current="page" href="#">
                  Home
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#">
                  Movies
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#">
                  About
                </a>
              </li>
            </ul>
          </div>
        </div>
      </nav>
    </>
  );
};

export default Header;
