import { useSelector } from "react-redux";

const SongDetails = () => {
  const { activeSong } = useSelector((state) => state.music);

  if (!activeSong) return <p>No song selected</p>;

  return <h2>{activeSong.trackName}</h2>;
};

export default SongDetails;
