import { useState } from "react";
import { useOutletContext } from "react-router-dom";

import UploadForm from "../components/UploadForm";


const UploadPage = () => {  
  const { setMessage } = useOutletContext<{ setMessage : ( msg: { msg: string, type?: "success" | "danger" | "warning" | "info" }) => void ;}>();

  return (
    <>
      <div className="d-flex justify-content-center">        
        <UploadForm onUploadSuccess = {setMessage} />
      </div>
    </>
  );
};

export default UploadPage;
