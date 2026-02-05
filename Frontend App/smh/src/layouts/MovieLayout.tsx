import { useState, useEffect } from "react";
import { useOutletContext } from "react-router-dom";

import Loading from "../components/Loading";
import MovieService from "../services/MovieService";
import MovieCard from "../components/MovieCard";
import MessageShow from "../components/MessageShow";

import "./MovieLayout.css";

interface Message {
  msg: string;
  type?: "success" | "danger" | "warning" | "info";
}

const MovieLayout = () => {
  // const [query, setQuery] = useState("chicken");
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState<Message>({ msg: "" });

  const { searchQuery } = useOutletContext<{ searchQuery: string }>();

  useEffect(() => {

    setLoading(true);
    MovieService(searchQuery)
      .then((data) => {
        setMovies(data || []);
        setLoading(false);
      })
      .catch((err) => {
        setMessage({
          msg: "Failed to load movies. Please try again.",
          type: "danger",
        });
        console.error(err);
        setLoading(false);
      });
  }, [searchQuery]);

  return (
    <>
      <div className="container c-container">
        <MessageShow
          message={message.msg}
          type={message?.type}
          onClose={() => setMessage({ msg: "" })}
        />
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
