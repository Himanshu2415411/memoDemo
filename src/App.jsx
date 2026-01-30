import { useState, useEffect } from "react";
import Easy from "./pages/Easy";
import Medium from "./pages/Medium";
import Hard from "./pages/Hard";

function App() {
  const [page, setPage] = useState("home");
  const [isPWA, setIsPWA] = useState(false);

  useEffect(() => {
    // ✅ Works for Chrome, Edge, Windows PWA
    const isStandalone =
      window.matchMedia("(display-mode: standalone)").matches ||
      window.matchMedia("(display-mode: window-controls-overlay)").matches ||
      window.navigator.standalone === true;

    setIsPWA(isStandalone);
  }, []);

  return (
    <div className="center">
      {isPWA && (
        <div className="pwa-banner">
          🚀 You are using the PWA version
        </div>
      )}

      {page === "home" && (
        <>
          <h1>Experiment 1.4</h1>
          <div className="btn-group">
            <button onClick={() => setPage("easy")}>Easy</button>
            <button onClick={() => setPage("medium")}>Medium</button>
            <button onClick={() => setPage("hard")}>Hard</button>
          </div>
        </>
      )}

      {page === "easy" && <Easy goBack={() => setPage("home")} />}
      {page === "medium" && <Medium goBack={() => setPage("home")} />}
      {page === "hard" && <Hard goBack={() => setPage("home")} />}
    </div>
  );
}

export default App;