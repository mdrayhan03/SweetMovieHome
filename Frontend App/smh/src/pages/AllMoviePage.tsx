import { useState } from "react";
import { useOutletContext } from "react-router-dom";

import FilterBar from "../components/FilterBar";
import MovieLayout from "../layouts/MovieLayout";

const AllMoviePage = () => {
  const [letter, setLetter] = useState("All");
  const { setMessage } = useOutletContext<{
    setMessage: (msg: {
      msg: string;
      type?: "success" | "danger" | "warning" | "info";
    }) => void;
  }>();
  return (
    <>
      <div className="d-flex flex-column justify-content-center align-items-center my-4">
        <FilterBar onSelect={setLetter} activeLetter={letter} />
        <div className="mt-4">
          <h3 className="text-light">Showing movie "{letter}"</h3>
          <MovieLayout searchQuery={letter} onMovieLoad={setMessage} />
        </div>
      </div>
    </>
  );
};

export default AllMoviePage;
