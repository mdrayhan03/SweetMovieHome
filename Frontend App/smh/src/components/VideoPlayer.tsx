import { useRef, useState } from "react";
import {
  PlayFill,
  PauseFill,
  ArrowsFullscreen,
  ChevronLeft,
  ChevronRight,
  VolumeUpFill,
  VolumeMuteFill,
  Pip,
} from "react-bootstrap-icons";

import "./VideoPlayer.css";

const VideoPlayer = ({ id }: { id: number }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.5);
  const [prevVolume, setPrevVolume] = useState(0.5);
  const [showTooltip, setShowTooltip] = useState(false);
  
  // New States for Progress and Time
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  // Helper: Format seconds to hh:mm:ss or mm:ss
  const formatTime = (timeInSeconds: number) => {
    const result = new Date(timeInSeconds * 1000).toISOString().slice(11, 19);
    if (timeInSeconds < 3600) return result.slice(3); // return mm:ss if under an hour
    return result;
  };

  const togglePlay = () => {
    if (videoRef.current) {
      isPlaying ? videoRef.current.pause() : videoRef.current.play();
      setIsPlaying(!isPlaying);
    }
  };

  // Update progress state as video plays
  const handleTimeUpdate = () => {
    if (videoRef.current) {
      setCurrentTime(videoRef.current.currentTime);
    }
  };

  // Get metadata like duration once video loads
  const handleLoadedMetadata = () => {
    if (videoRef.current) {
      setDuration(videoRef.current.duration);
    }
  };

  // Seek video when slider changes
  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseFloat(e.target.value);
    if (videoRef.current) {
      videoRef.current.currentTime = val;
      setCurrentTime(val);
    }
  };

  const skip = (amount: number) => {
    if (videoRef.current) videoRef.current.currentTime += amount;
  };

  const handleVolume = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseFloat(e.target.value);
    setVolume(val);
    if (videoRef.current) {
      videoRef.current.volume = val;
      videoRef.current.muted = val === 0;
    }
  };

  const toggleFullScreen = () => {
    if (!document.fullscreenElement) {
      containerRef.current?.requestFullscreen();
    } else {
      document.exitFullscreen();
    }
  };

  const togglePiP = async () => {
    try {
      if (videoRef.current !== document.pictureInPictureElement) {
        await videoRef.current?.requestPictureInPicture();
      } else {
        await document.exitPictureInPicture();
      }
    } catch (error) {
      console.error("PiP failed", error);
    }
  };

  const toggleMute = () => {
    if (videoRef.current) {
      if (volume > 0) {
        setPrevVolume(volume);
        setVolume(0);
        videoRef.current.volume = 0;
      } else {
        const restoreVol = prevVolume === 0 ? 0.2 : prevVolume;
        setVolume(restoreVol);
        videoRef.current.volume = restoreVol;
      }
    }
  };

  const progressPercent = duration > 0 ? (currentTime / duration) * 100 : 0;
  const volumePercent = volume * 100;

  // console.log(src);

  return (
    <div ref={containerRef} className="player-wrapper position-relative bg-black rounded overflow-hidden">
      <video
        ref={videoRef}
        src={`http://127.0.0.1:8000/api/stream/watch-stream/${id}`}
        className="w-100"
        controls={false}
        onTimeUpdate={handleTimeUpdate}
        onLoadedMetadata={handleLoadedMetadata}
        onClick={togglePlay}
      />

      <div className="position-absolute bottom-0 w-100 p-3 bg-dark bg-opacity-75 text-white">
        
        {/* TOP: Progress Bar Section */}
        <div className="d-flex align-items-center gap-3 mb-2">
          <span className="time-display">{formatTime(currentTime)}</span>
          <input
            type="range"
            min="0"
            max={duration || 0}
            step="0.1"
            value={currentTime}
            onChange={handleSeek}
            className="video-progress-slider flex-grow-1"
            style={{
              background: `linear-gradient(to right, #ff0000 ${progressPercent}%, rgba(255, 255, 255, 0.2) ${progressPercent}%)`,
            }}
          />
          <span className="time-display">{formatTime(duration)}</span>
        </div>

        {/* BOTTOM: Buttons Section */}
        <div className="d-flex align-items-center justify-content-between">
          
          {/* LEFT: Sound */}
          <div
            className="d-flex align-items-center gap-2 position-relative"
            style={{ flex: 1 }}
            onMouseEnter={() => setShowTooltip(true)}
            onMouseLeave={() => setShowTooltip(false)}
          >
            <div onClick={toggleMute} className="cursor-pointer d-flex align-items-center">
              {volume === 0 ? <VolumeMuteFill size={20} /> : <VolumeUpFill size={20} />}
            </div>
            <input
              type="range"
              min="0"
              max="1"
              step="0.01"
              value={volume}
              onChange={handleVolume}
              className="volume-slider"
              style={{
                width: "80px",
                background: `linear-gradient(to right, white ${volumePercent}%, rgba(255, 255, 255, 0.2) ${volumePercent}%)`,
              }}
            />
            {showTooltip && (
              <div className="volume-tooltip" style={{ left: `calc(${volumePercent}% + 28px)` }}>
                {Math.round(volumePercent)}
              </div>
            )}
          </div>

          {/* MIDDLE: Playback */}
          <div className="d-flex align-items-center gap-4 justify-content-center" style={{ flex: 1 }}>
            <ChevronLeft size={24} className="cursor-pointer" onClick={() => skip(-10)} />
            <div onClick={togglePlay} className="cursor-pointer">
              {isPlaying ? <PauseFill size={40} /> : <PlayFill size={40} />}
            </div>
            <ChevronRight size={24} className="cursor-pointer" onClick={() => skip(10)} />
          </div>

          {/* RIGHT: Extra Actions */}
          <div className="d-flex align-items-center gap-3 justify-content-end" style={{ flex: 1 }}>
            <Pip size={22} className="cursor-pointer" onClick={togglePiP} />
            <ArrowsFullscreen size={20} className="cursor-pointer" onClick={toggleFullScreen} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default VideoPlayer;