import { useState } from "react";

import MovieUploadPreviewer from "./MovieUploadPreviewer";
import ThumbnilUploadPreviewer from "./ThumbnilUploadPreviewer";

import "./UploadForm.css";

const UploadForm = ({ onUploadSuccess } : { 
  onUploadSuccess: (m: { msg: string, type?: "success" | "danger" | "warning" | "info" }) => void 
}) => {
  const [ startProgress, setStartProgress ] = useState(false);
  const [ progress, setProgress ] = useState(0);

  const handleMessage = (msg: string, type: "success" | "danger" | "warning" | "info") => {
    onUploadSuccess({
      msg: msg,
      type: type
    })
  }

  // handleMessage("test", "success") ;

  return (
    <>
      <div className="d-flex flex-column gap-4 my-4">
        {startProgress && (
          <div>
            <h5 className="text-white">Uploading...</h5>
            <div
              className="progress c-upload-progress"
              role="progressbar"
              aria-label="Basic example"
              aria-valuenow={progress}
              aria-valuemin={0}
              aria-valuemax={100}
            >
              <div
                className="progress-bar bg-danger"
                style={{ width: `${progress}%` }}
              ></div>
            </div>
          </div>
        )}
        <form className="w-100 p-4 c-form rounded">
          <h4 className="text-center text-white py-3">
            Upload your movie here
          </h4>
          <div className="mb-3">
            <label
              htmlFor="exampleFormControlInput1"
              className="form-label text-white"
            >
              Movie Name
            </label>
            <input
              type="text"
              className="form-control c-form-input"
              id="exampleFormControlInput1"
              placeholder="Movie Name"
            />
          </div>
          <div className="mb-3">
            <label
              htmlFor="exampleFormControlInput1"
              className="form-label text-white"
            >
              Select video (MP4) &nbsp;
              <span className="text-danger">*</span>
            </label>
            <input
              type="file"
              className="form-control c-form-input"
              id="exampleFormControlInput1"
              accept="video/mp4"
              placeholder="Movie File"
              required
            />
            <MovieUploadPreviewer src={""} />
          </div>
          <div className="mb-3">
            <label
              htmlFor="exampleFormControlInput1"
              className="form-label text-white"
            >
              Thumbnil Image
            </label>
            <input
              type="file"
              className="form-control c-form-input"
              id="exampleFormControlInput1"
              accept="image/*"
              placeholder="Thumbnil image"
            />
            <ThumbnilUploadPreviewer src={""} />
          </div>
          <div className="mb-3">
            <button className="btn btn-success w-100" type="submit" disabled>
              <span
                className="spinner-grow spinner-grow-sm visually-hidden"
                aria-hidden="true"
              ></span>
              &nbsp;
              <span role="status">Upload</span>
            </button>
          </div>
        </form>
      </div>
    </>
  );
};

export default UploadForm;
