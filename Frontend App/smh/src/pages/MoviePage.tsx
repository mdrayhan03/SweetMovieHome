import { useOutletContext, useParams } from "react-router-dom";

import VideoPlayer from "../components/VideoPlayer";
import MovieLayout from "../layouts/MovieLayout";

const MoviePage = () => {
  // 1. Extract id (TS sees this as string | undefined)
  const { id } = useParams<{ id: string }>();
  const { setMessage } = useOutletContext<{ setMessage : ( msg: { msg: string, type?: "success" | "danger" | "warning" | "info" }) => void ;}>();

  // 2. Convert to int with a fallback string to satisfy parseInt
  const movieId = parseInt(id ?? "", 10);

  // 3. Guard Clause: Don't render if the ID is invalid or missing
  if (isNaN(movieId)) {
    return (
      <div className="flex justify-center items-center h-screen">
        <p>Invalid Movie ID provided.</p>
      </div>
    );
  }

  return (
    <>
      <div className="container">
        <VideoPlayer id={movieId} />
      </div>
      <MovieLayout searchQuery={""} onMovieLoad={setMessage} />
    </>
  );
};

export default MoviePage;
