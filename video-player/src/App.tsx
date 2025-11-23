import { useRef, useState } from "react";
import "./App.css";

function App() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(1);

  const togglePlay = () => {
    const v = videoRef.current;
    if (!v) return;

    if (isPlaying) {
      v.pause();
      setIsPlaying(false);
    } else {
      v.play();
      setIsPlaying(true);
    }
  };

  const changeVolume = (e: React.ChangeEvent<HTMLInputElement>) => {
    const v = videoRef.current;
    if (!v) return;

    const vol = Number(e.target.value);
    v.volume = vol;
    setVolume(vol);
  };

  return (
    <div className="container">
      <h1 className="title">Player de Vídeo</h1>

      <video
        ref={videoRef}
        src="/video.mp4"
        className="video"
        controls={false}
      ></video>

      <div className="controls">
        <button className="play-btn" onClick={togglePlay}>
          {isPlaying ? "Pausar" : "Reproduzir"}
        </button>

        <div className="volume-box">
          <label>Volume</label>
          <input
            type="range"
            min="0"
            max="1"
            step="0.01"
            value={volume}
            onChange={changeVolume}
            className="volume-slider"
          />
        </div>
      </div>
    </div>
  );
}

export default App;
