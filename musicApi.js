import axios from "axios";

export const fetchSongs = async () => {
  const res = await axios.get(
    "https://itunes.apple.com/search?term=pop&media=music"
  );
  return res.data.results;
};
