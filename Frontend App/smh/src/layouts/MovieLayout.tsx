import { useState, useEffect } from "react";

import Loading from "../components/Loading";
import MovieService from "../services/MovieService";
import MovieCard from "../components/MovieCard";

import "./MovieLayout.css";

const MovieLayout = ({searchQuery, onMovieLoad} : {searchQuery : string,
  onMovieLoad: (m: { msg: string, type?: "success" | "danger" | "warning" | "info" }) => void 
}) => {
  // const [query, setQuery] = useState("chicken");
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);

  const handleMessage = (msg: string, type: "success" | "danger" | "warning" | "info") => {
    onMovieLoad({
      msg: msg,
      type: type
    })
  }

  useEffect(() => {
    setLoading(true);
    MovieService(searchQuery)
      .then((data) => {
        setMovies(data || []);
        // setMessage({
        //   msg: "Movie loaded successfully.",
        //   type: "success",
        // });
        setLoading(false);
      })
      .catch((err) => {
        handleMessage("Failed to load movies. Please try again.", "danger");
        console.error(err);
        setLoading(false);
      });
  }, [searchQuery]);

  return (
    <>
      <div className="container c-container">
        {loading && <Loading />}
        <div className="c-movies">
          {movies && movies.length > 0
            ? movies.map((movie: any) => (
                <MovieCard
                  key={movie.idMeal}
                  id={movie.idMeal}
                  title={movie.strMeal}
                  imgSrc={movie.strMealThumb}
                />
              ))
            : !loading && <p className="text-center" style={{color:'white'}}>No results found.</p>}
        </div>
      </div>
    </>
  );
};

export default MovieLayout;
