import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  songs: [],
  activeSong: null,
  isPlaying: false,
};

const musicSlice = createSlice({
  name: "music",
  initialState,
  reducers: {
    setSongs: (state, action) => {
      state.songs = action.payload;
    },
    setActiveSong: (state, action) => {
      state.activeSong = action.payload;
      state.isPlaying = true;
    },
    playPause: (state, action) => {
      state.isPlaying = action.payload;
    },
  },
});

export const { setSongs, setActiveSong, playPause } = musicSlice.actions;
export default musicSlice.reducer;
