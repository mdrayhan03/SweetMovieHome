import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowBarRight } from "react-bootstrap-icons";

const NotFound = () => {
  const [seconds, setSeconds] = useState(5);
  const navigate = useNavigate();

  useEffect(() => {
    // 1. Create a timer that decreases the count every second
    const timer = setInterval(() => {
      setSeconds((prev) => prev - 1);
    }, 1000);

    // 2. When seconds reach 0, navigate home
    if (seconds === 0) {
      navigate("/");
    }

    // 3. Cleanup the interval to prevent memory leaks
    return () => clearInterval(timer);
  }, [seconds, navigate]);

  return (
    <div className="d-flex flex-column align-items-center justify-content-center vh-100 text-white text-center">
      <h1 className="display-1 fw-bold">404</h1>
      <h2>Oops! That page doesn't exist.</h2>
      <p className="mt-3">
        Redirecting you to the home page in <strong>{seconds}</strong> seconds...
      </p>
      <button 
        className="btn btn-primary mt-3" 
        onClick={() => navigate("/")}
      >        
        Go Home Now &nbsp;
        <ArrowBarRight />
      </button>
    </div>
  );
};

export default NotFound;