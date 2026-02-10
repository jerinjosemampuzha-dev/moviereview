import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import movies from "../data/movies.json";
import VideoBackground from "./VideoBackground";

function Review() {
  const { id } = useParams();
  const movie = movies.find((m) => m.id === Number(id));

  const storageKey = `reviews_movie_${id}`;
  const isLoggedIn = localStorage.getItem("isLoggedIn") === "true";

  const [rating, setRating] = useState(5);
  const [review, setReview] = useState("");
  const [savedReviews, setSavedReviews] = useState([]);

  // Load reviews from localStorage
  useEffect(() => {
    const existing = localStorage.getItem(storageKey);
    if (existing) {
      setSavedReviews(JSON.parse(existing));
    }
  }, [storageKey]);

  const handleSubmit = (e) => {
    e.preventDefault();

    const newReview = {
      rating,
      review,
      date: new Date().toLocaleString(),
    };

    const updatedReviews = [...savedReviews, newReview];

    localStorage.setItem(storageKey, JSON.stringify(updatedReviews));
    setSavedReviews(updatedReviews);
    setReview("");
    alert("Review saved!");
  };

  const deleteReview = (index) => {
    const updatedReviews = savedReviews.filter((_, i) => i !== index);
    localStorage.setItem(storageKey, JSON.stringify(updatedReviews));
    setSavedReviews(updatedReviews);
    alert("Review deleted!");
  };

  if (!movie) {
    return <h2 style={{ textAlign: "center", color: "white" }}>Movie not found</h2>;
  }

  return (
    <VideoBackground>
      <div style={{ textAlign: "center", width: "100%" }}>
        <h2>
          Review: {movie.name} ({movie.year})
        </h2>

        <img
          src={`/images/${movie.poster}`}
          alt={movie.name}
          style={{
            width: "220px",
            height: "300px",
            objectFit: "cover",
            borderRadius: "10px",
          }}
        />

        {/* ===== LOGIN CHECK ===== */}
        {!isLoggedIn ? (
          <div style={{ marginTop: "20px", color: "yellow", fontWeight: "bold" }}>
            Please login to write a review. <br />
            <Link to="/login" style={{ color: "cyan" }}>
              Go to Login
            </Link>
          </div>
        ) : (
          <form onSubmit={handleSubmit} style={{ marginTop: "20px" }}>
            <div>
              <label>Rating: </label>
              <select
                value={rating}
                onChange={(e) => setRating(Number(e.target.value))}
              >
                <option value="1">⭐ 1</option>
                <option value="2">⭐ 2</option>
                <option value="3">⭐ 3</option>
                <option value="4">⭐ 4</option>
                <option value="5">⭐ 5</option>
              </select>
            </div>

            <div style={{ marginTop: "15px" }}>
              <textarea
                placeholder="Write your review here..."
                value={review}
                onChange={(e) => setReview(e.target.value)}
                style={{ width: "300px", height: "100px" }}
                required
              />
            </div>

            <button style={{ marginTop: "10px", padding: "8px 15px" }}>
              Submit Review
            </button>
          </form>
        )}

        <h3 style={{ marginTop: "30px" }}>Saved Reviews</h3>

        {savedReviews.length === 0 ? (
          <p>No reviews yet.</p>
        ) : (
          savedReviews.map((r, index) => (
            <div
              key={index}
              style={{
                background: "rgba(0,0,0,0.6)",
                margin: "10px auto",
                padding: "10px",
                width: "60%",
                borderRadius: "8px",
                color: "white",
              }}
            >
              <p>⭐ Rating: {r.rating}</p>
              <p>{r.review}</p>
              <small>{r.date}</small>
              <br />

              <button
                onClick={() => deleteReview(index)}
                style={{
                  marginTop: "8px",
                  padding: "6px 10px",
                  backgroundColor: "red",
                  color: "white",
                  border: "none",
                  cursor: "pointer",
                }}
              >
                Delete ❌
              </button>
            </div>
          ))
        )}

        <p style={{ marginTop: "20px" }}>
          <Link to="/movies" style={{ color: "cyan" }}>
            ⬅ Back to Movies
          </Link>
        </p>
      </div>
    </VideoBackground>
  );
}

export default Review;
