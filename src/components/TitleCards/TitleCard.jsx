import React, {useEffect, useRef, useState} from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { useWatchLater } from "../../context/WatchLaterContext";
import "./Titlecard.css";
import cards_data from "../../assets/cards/Cards_data";


const TitleCard = ({title,category}) => {
  const [apiData,setApiData] = useState([])
  const cardsRef = useRef();
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const { addToWatchLater, isInWatchLater } = useWatchLater();

  const options = {
    method: 'GET',
    headers: {
      accept: 'application/json',
      Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI5MWNiMmJmMmU5NzUyOGE3OGFiMmE5YTAyZGM3NDUyZiIsIm5iZiI6MTc1Mzg2ODYyNS40OTksInN1YiI6IjY4ODllOTUxNWE2YTk1N2IwZjY5NDQzOSIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.0I58GseQIbkr5PVdnGlRb2Rte3zTGWK-Cmy8r-raBaQ'
    }
  };
  
  
const handleWheel = (event) => {
event.preventDefault();
cardsRef.current.scrollLeft += event.deltaY
}

const handleCardClick = (movieId) => {
  if (isAuthenticated) {
    navigate(`/player/${movieId}`);
  } else {
    navigate('/login');
  }
}

const handleWatchLaterClick = (e, movie) => {
  e.stopPropagation(); // Prevent card click when clicking the button
  addToWatchLater({
    id: movie.id,
    title: movie.original_title,
    description: movie.overview,
    image: `https://image.tmdb.org/t/p/w500${movie.backdrop_path}`
  });
}

useEffect(()=> {
  fetch(
    `https://api.themoviedb.org/3/movie/${category ? category:"now_playing"}?language=en-US&page=1`,
    options
  )
    .then((res) => res.json())
    .then((res) => setApiData(res.results))
    .catch((err) => console.error(err));

cardsRef.current.addEventListener("wheel", handleWheel)


},[])
  return (
    <div className="title-cards">
      <h2 className="text-lg">{title ? title : "Popular on Netflix"}</h2>
      <div className="card-list " ref={cardsRef}>
        {apiData.map((card, index) => {
          const isInList = isInWatchLater(card.id);
          return (
            <div
              className="card"
              key={index}
              onClick={() => handleCardClick(card.id)}
              style={{ cursor: "pointer" }}
            >
              <img
                style={{ width: "250px" }}
                src={`https://image.tmdb.org/t/p/w500` + card.backdrop_path}
                alt=""
              />
              <div className="movie-card">
              <h3 className="movie-title">{card.original_title.slice(0, 18)}</h3>
              <button 
                className={`watch-later-btn ${isInList ? 'in-list' : ''}`}
                onClick={(e) => handleWatchLaterClick(e, card)}
              >
                {isInList ? '✓ Added' : 'Watch Later'}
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
