import { useSelector } from "react-redux";

const TopPlay = () => {
  const { activeSong } = useSelector((state) => state.music);

  return (
    <div className="now-playing">
      Now Playing:{" "}
      <strong>{activeSong ? activeSong.trackName : "None"}</strong>
    </div>
  );
};

export default TopPlay;
