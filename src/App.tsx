import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import VideoPlayerPage from "./pages/VideoPlayerPage";
import MiniPlayer from "./components/MiniPlayer";

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/video/:slug" element={<VideoPlayerPage />} />
      </Routes>

      <MiniPlayer />
    </>
  );
}

export default App;
