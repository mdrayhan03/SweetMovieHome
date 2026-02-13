import { Pause } from "react-bootstrap-icons";
import "./UploadPreview.css"

const MovieUploadPreviewer = ({ src }: { src?: string }) => {
  return (
    <>
      <div className="w-100 c-preview">
        {src ? (
          <video src={src} controls muted className="w-100">
            Your browser does not support the video tag.
          </video>
        ) : (
          <div className="w-100 h-100 c-demo-preview">
            <Pause className="c-demo-pause" size={96} />
          </div>
        )}
      </div>
    </>
  );
};

export default MovieUploadPreviewer;
