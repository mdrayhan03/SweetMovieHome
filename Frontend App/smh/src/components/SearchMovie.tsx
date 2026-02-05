import { Search, X } from "react-bootstrap-icons";

import "./SearchMovie.css";

const SearchMovie = ({active, setActive, setSearchQuery}: any) => {

  return (
    <>
      <div className={`input-group py-2 c-input ${active && "active"}`}>
        <span className="input-group-text" id="basic-addon1">
          <Search />
        </span>
        <input
          type="text"
          className="form-control"
          placeholder="Search"
          aria-label="Search"
          aria-describedby="basic-addon1"
          // value={query}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
        <span
          className="input-group-text"
          id="basic-addon1"
          onClick={() => setActive(false)}
          style={{ cursor: "pointer" }}
        >
          <X color="red" size={24} />
        </span>
      </div>
    </>
  );
};

export default SearchMovie;
