import React, { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { useWatchLater } from "../../context/WatchLaterContext";
import "./Titlecard.css";

const TitleCard = ({ title, category }) => {
  const [apiData, setApiData] = useState([]);
  const cardsRef = useRef(null);
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const { addToWatchLater, isInWatchLater } = useWatchLater();

  const options = {
    method: "GET",
    headers: {
      accept: "application/json",
      Authorization:
        "Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI5MWNiMmJmMmU5NzUyOGE3OGFiMmE5YTAyZGM3NDUyZiIsIm5iZiI6MTc1Mzg2ODYyNS40OTksInN1YiI6IjY4ODllOTUxNWE2YTk1N2IwZjY5NDQzOSIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.0I58GseQIbkr5PVdnGlRb2Rte3zTGWK-Cmy8r-raBaQ",
    },
  };

  const handleWheel = (event) => {
    if (!cardsRef.current) return;
    event.preventDefault();
    cardsRef.current.scrollLeft += event.deltaY;
  };

  const handleCardClick = (movieId) => {
    // Try to go directly; guard will redirect to /login with intent if needed
    if (isAuthenticated) {
      navigate(`/player/${movieId}`);
    } else {
      navigate(`/player/${movieId}`, { replace: false }); // let guard carry "from"
    }
  };

  const handleWatchLaterClick = (e, movie) => {
    e.stopPropagation();
    addToWatchLater({
      id: movie.id,
      title: movie.original_title || movie.name || "Untitled",
      description: movie.overview || "",
      image: `https://image.tmdb.org/t/p/w500${movie.backdrop_path || movie.poster_path}`,
    });
  };

  useEffect(() => {
    let mounted = true;
    fetch(
      `https://api.themoviedb.org/3/movie/${category || "now_playing"}?language=en-US&page=1`,
      options
    )
      .then((res) => res.json())
      .then((res) => {
        if (mounted) setApiData(res?.results || []);
      })
      .catch((err) => console.error(err));

    const node = cardsRef.current;
    if (node) node.addEventListener("wheel", handleWheel, { passive: false });

    return () => {
      mounted = false;
      if (node) node.removeEventListener("wheel", handleWheel);
    };
  }, [category]);

  return (
    <div className="title-cards">
      <h2 className="text-lg">{title || "Popular on Netflix"}</h2>
      <div className="card-list" ref={cardsRef}>
        {apiData.map((card) => {
          const inList = isInWatchLater(card.id);
          return (
            <div
              className="card"
              key={card.id}
              onClick={() => handleCardClick(card.id)}
              style={{ cursor: "pointer" }}
            >
              <img
                style={{ width: "250px" }}
                src={`https://image.tmdb.org/t/p/w500${card.backdrop_path || card.poster_path}`}
                alt={card.original_title || card.name}
              />
              <div className="movie-card">
                <h3 className="movie-title">
                  {(card.original_title || card.name || "").slice(0, 18)}
                </h3>
                <button
                  className={`watch-later-btn ${inList ? "in-list" : ""}`}
                  onClick={(e) => handleWatchLaterClick(e, card)}
                >
                  {inList ? "✓ Added" : "Watch Later"}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default TitleCard;
