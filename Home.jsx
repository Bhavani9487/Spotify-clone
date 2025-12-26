import { useEffect } from "react";
import { fetchSongs } from "../services/musicApi";
import { useDispatch, useSelector } from "react-redux";
import { setSongs, setActiveSong } from "../redux/musicSlice";

const Home = () => {
  const dispatch = useDispatch();
  const { songs } = useSelector((state) => state.music);

  useEffect(() => {
    fetchSongs().then((data) => dispatch(setSongs(data)));
  }, []);

  return (
    <div className="song-list">
      {songs.map((song) => (
        <div
          key={song.trackId}
          className="song-item"
          onClick={() => dispatch(setActiveSong(song))}
        >
          <div className="song-title">{song.trackName}</div>
          <div className="song-artist">{song.artistName}</div>
        </div>
      ))}
    </div>
  );
};

export default Home;
