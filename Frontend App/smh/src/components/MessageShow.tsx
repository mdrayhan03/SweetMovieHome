import { useEffect, useState } from "react";

import "./MessageShow.css";

interface Props {
  message: string;
  type?: "success" | "danger" | "warning" | "info"; // Fixed types for better safety
  onClose: () => void; // Function to clear the message in the parent
}

const MessageShow = ({ message, type = "success", onClose }: Props) => {
  const [progress, setProgress] = useState(0);

  const handleClick = () => {
    onClose();
  };

  useEffect(() => {
    if (!message) return;

    // Reset progress immediately when a new message arrives
    setProgress(0);
    // 1. Setup for the Progress Bar
    const duration = 3000; // Total time in ms
    const intervalTime = 30; // Update every 30ms for smoothness
    let elapsed = 0;

    const progressTimer = setInterval(() => {
      elapsed += intervalTime;
      const currentProgress = (elapsed / duration) * 100;

      if (currentProgress >= 100) {
        clearInterval(progressTimer);
      } else {
        setProgress(currentProgress);
      }
    }, intervalTime);

    // 2. Setup for the Close Action
    const closeTimer = setTimeout(() => {
      onClose();
    }, duration);

    // 3. Cleanup: Clear both if component unmounts
    return () => {
      clearInterval(progressTimer);
      clearTimeout(closeTimer);
    };
  }, [message, onClose]);

  if (!message) return null;

  return (
    <>
      <div
        className={`alert alert-${type} c-message`}
        role="alert"
        onClick={handleClick}
      >
        <span>{message}</span>
        <div className="c-progress">
          <div
            className="c-progress-bar"
            style={{ width: `${progress}%` }}
          ></div>
        </div>
      </div>
    </>
  );
};

export default MessageShow;
