// import { useState } from "react";
import { useNavigate } from "react-router-dom";

import "./MovieCard.css";

interface Props {
  id: number;
  title: string;
  imgSrc: string;
}

const MovieCard = ({ id, title, imgSrc }: Props) => {
  // const [hoverTimer, setHoverTimer] = useState<number | null>(null);

  const navigate = useNavigate();

  const handleWatchNow = () => {
    navigate(`movie/${id}`);
  };

  return (
    <>
      <div
        className="card p-3 c-card"
        style={{ width: "18rem" }}
        onClick={handleWatchNow}
      >
        <img src={imgSrc} className="card-img-top" alt="..." />
        <div className="card-body">
          <h5 className="card-title">{title}</h5>
          {/* <p className="card-text">Some quick example text to build on the card title and make up the bulk of the card’s content.</p> */}
        </div>
      </div>
    </>
  );
};

export default MovieCard;
