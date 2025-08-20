import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home/Home";
import Login from "./pages/Login/Login";
import Player from "./pages/Player/Player";
import WatchLater from "./components/WatchLater/WatchLater";
import { AuthProvider } from "./context/AuthContext";
import { WatchLaterProvider } from "./context/WatchLaterContext";
import ProtectedRoutes from "./components/ProtectedRoutes";

function App() {
  return (
    <AuthProvider>
      <WatchLaterProvider>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/watch-later" element={<WatchLater />} />
          {/* Guard only the player route */}
          <Route element={<ProtectedRoutes />}>
            <Route path="/player/:id" element={<Player />} />
          </Route>
        </Routes>
      </WatchLaterProvider>
    </AuthProvider>
  );
}

export default App;
