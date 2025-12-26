import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import SongDetails from "./pages/SongDetails";
import Sidebar from "./components/Sidebar";
import TopPlay from "./components/TopPlay";
import Player from "./components/Player";

function App() {
  return (
    <BrowserRouter>
      <div style={{ width: "100%" }}>
        <Sidebar />
        <TopPlay />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/song" element={<SongDetails />} />
        </Routes>
        <Player />
      </div>
    </BrowserRouter>
  );
}

export default App;
