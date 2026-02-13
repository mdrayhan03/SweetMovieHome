const handleCopy = ({text, setMessage}: {text: string, setMessage : ( msg: { msg: string, type?: "success" | "danger" | "warning" | "info" }) => void }) => {
  navigator.clipboard.writeText(text).then(() => {
    // This uses the setMessage from your App context we set up earlier
    setMessage({ 
      msg: `Copied: ${text}`, 
      type: "success" 
    });
  }).catch(err => {
    console.error("Failed to copy!", err);
  });
};

export default handleCopy