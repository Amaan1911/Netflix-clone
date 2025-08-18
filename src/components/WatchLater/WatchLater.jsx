import React from 'react';
import { useWatchLater } from '../../context/WatchLaterContext';
import Navbar from '../Navbar/Navbar';
import './WatchLater.css';

const WatchLater = () => {
  const { watchLaterMovies, removeFromWatchLater } = useWatchLater();

  if (watchLaterMovies.length === 0) {
    return (
      <div className="watch-later-page ">
        <Navbar />
        <div className="watch-later-container ">
          <h2>Watch Later</h2>
          <p>No movies in your watch later list.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="watch-later-page">
      <Navbar />
      <div className="watch-later-container">
        <h2>Watch Later ({watchLaterMovies.length})</h2>
        <div className="watch-later-grid">
          {watchLaterMovies.map((movie) => (
            <div key={movie.id} className="watch-later-card">
              <img 
                src={movie.image} 
                alt={movie.title} 
                className="movie-poster"
              />
              <div className="movie-info">
                <h3>{movie.title}</h3>
                <p>{movie.description}</p>
                <button 
                  className="remove-btn"
                  onClick={() => removeFromWatchLater(movie.id)}
                >
                  Remove from Watch Later
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default WatchLater; 