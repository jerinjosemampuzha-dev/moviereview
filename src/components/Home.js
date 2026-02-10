import React from "react";
import { Link } from "react-router-dom";
import bgVideo from "../asset/ai.mp4"; // keep YOUR folder name

function Home() {
  return (
    <div
      style={{
        position: "relative",
        height: "100vh",
        overflow: "hidden",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      {/* ===== BACKGROUND VIDEO ===== */}
      <video
        autoPlay
        loop
        muted
        playsInline
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          zIndex: -1,
        }}
      >
        <source src={bgVideo} type="video/mp4" />
      </video>

      {/* ===== CENTERED CONTENT BOX ===== */}
      <div
        style={{
          textAlign: "center",
          padding: "30px 40px",
          borderRadius: "15px",
          background: "rgba(0, 0, 0, 0.6)",
          color: "white",
        }}
      >
        <h1>🎬 Jereview</h1>
        <p>Malayalam Movie Reviews (2020–2026)</p>

        <div>
          <Link to="/login">
            <button style={{ margin: "10px", padding: "10px 20px" }}>
              Login
            </button>
          </Link>

          <Link to="/signup">
            <button style={{ margin: "10px", padding: "10px 20px" }}>
              Signup
            </button>
          </Link>

          <Link to="/movies">
            <button style={{ margin: "10px", padding: "10px 20px" }}>
              View Movies
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Home;
