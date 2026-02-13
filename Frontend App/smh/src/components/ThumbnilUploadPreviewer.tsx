import { Camera } from "react-bootstrap-icons";

import "./UploadPreview.css"

const ThumbnilUploadPreviewer = ({ src }: { src?: string }) => {
  return (
    <>
      <div className="w-100 c-preview">
        {src ? (
          <img src={src} className="w-100" />
        ) : (
          <div className="w-100 h-100 c-demo-preview">
            <Camera className="c-demo-pause" size={96} />
          </div>
        )}
      </div>
    </>
  );
};

export default ThumbnilUploadPreviewer;
