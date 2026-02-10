import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import movies from "../data/movies.json";
import VideoBackground from "./VideoBackground";

function Movies() {
  const [search, setSearch] = useState("");
  const [year, setYear] = useState("all");
  const [ratings, setRatings] = useState({});

  useEffect(() => {
    const ratingMap = {};

    movies.forEach((movie) => {
      const key = `reviews_movie_${movie.id}`;
      const saved = localStorage.getItem(key);

      if (saved) {
        const reviews = JSON.parse(saved);
        const avg =
          reviews.reduce((sum, r) => sum + Number(r.rating), 0) /
          reviews.length;

        ratingMap[movie.id] = {
          avg: Number(avg.toFixed(1)),
          count: reviews.length,
        };
      } else {
        ratingMap[movie.id] = { avg: 0, count: 0 };
      }
    });

    setRatings(ratingMap);
  }, []);

  const filteredMovies = movies.filter((movie) => {
    const matchName = movie.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchYear = year === "all" || movie.year === Number(year);

    return matchName && matchYear;
  });

  return (
    <VideoBackground>
      <div style={{ textAlign: "center", width: "100%" }}>
        <h2>🎬 Malayalam Movies (2020–2026)</h2>

        <input
          type="text"
          placeholder="Search movie..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{ padding: "8px", width: "250px", marginRight: "10px" }}
        />

        <select
          value={year}
          onChange={(e) => setYear(e.target.value)}
          style={{ padding: "8px" }}
        >
          <option value="all">All Years</option>
          <option value="2020">2020</option>
          <option value="2021">2021</option>
          <option value="2022">2022</option>
          <option value="2023">2023</option>
          <option value="2024">2024</option>
        </select>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
            gap: "20px",
            padding: "30px",
          }}
        >
          {filteredMovies.map((movie) => (
            <div
              key={movie.id}
              style={{
                background: "rgba(0,0,0,0.6)",
                padding: "15px",
                borderRadius: "10px",
              }}
            >
              <img
                src={`/images/${movie.poster}`}
                alt={movie.name}
                style={{
                  width: "100%",
                  height: "250px",
                  objectFit: "cover",
                }}
              />

              <h3>{movie.name}</h3>
              <p>Year: {movie.year}</p>

              <p>
  ⭐{" "}
  {ratings[movie.id]
    ? ratings[movie.id].count === 0
      ? "No reviews yet"
      : `${ratings[movie.id].avg} — ${ratings[movie.id].count} reviews`
    : "Loading ratings..."}
</p>

              <Link to={`/review/${movie.id}`}>
                <button>View & Review</button>
              </Link>
            </div>
          ))}
        </div>

        <Link to="/">⬅ Back to Home</Link>
      </div>
    </VideoBackground>
  );
}

export default Movies;
