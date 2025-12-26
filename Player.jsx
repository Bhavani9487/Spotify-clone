import { useSelector } from "react-redux";

const Player = () => {
  const { activeSong } = useSelector((state) => state.music);

  if (!activeSong) return null;

  return (
    <div className="player">
      <p style={{ marginBottom: "6px" }}>{activeSong.trackName}</p>
      <audio
        src={activeSong.previewUrl}
        controls
        autoPlay
        style={{ width: "100%" }}
      />
    </div>
  );
};

export default Player;
