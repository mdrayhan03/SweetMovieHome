// import UploadForm from "../components/UploadForm";
import { useState } from "react";
import { useOutletContext } from "react-router-dom";

import FilterBar from "../components/FilterBar";
import MovieLayout from "../layouts/MovieLayout";
// import VideoPlayer from "../components/VideoPlayer"

const HomePage = () => {
  // const url = 'http://127.0.0.1:8000/api/media/hls/3/playlist.m3u8';
  const [letter, setLetter] = useState("All") ;
  const { searchQuery } = useOutletContext<{ searchQuery: string }>();
  const { setMessage } = useOutletContext<{ setMessage : ( msg: { msg: string, type?: "success" | "danger" | "warning" | "info" }) => void ;}>();

  return (
    <>
      <div className="d-flex flex-column justify-content-center align-items-center">
        {/* <FilterBar onSelect={setLetter} activeLetter={letter} /> */}
        <MovieLayout searchQuery={ searchQuery } onMovieLoad={setMessage} />
        {/* <UploadForm /> */}
        {/* <VideoPlayer src={url} /> */}
      </div>
    </>
  );
};

export default HomePage;
