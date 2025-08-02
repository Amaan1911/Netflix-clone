import React, { createContext, useContext, useState } from 'react';

const WatchLaterContext = createContext(); //context

export const useWatchLater = () => useContext(WatchLaterContext);  // to be imported in the components

export const WatchLaterProvider = ({ children }) => { //context provider
  const [watchLaterMovies, setWatchLaterMovies] = useState([]);

  // const addToWatchLater = (movie) => {
  //   if (!watchLaterMovies.some(m => m.id === movie.id)) {
  //     setWatchLaterMovies([...watchLaterMovies, movie]);
  //   }
  // };

  const addToWatchLater = (movie) => {
    const found = watchLaterMovies.find(m => m.id === movie.id);
    if (!found) {
      setWatchLaterMovies([...watchLaterMovies, movie]);
    }
  };

  
  const removeFromWatchLater = (movieId) => {
    setWatchLaterMovies(watchLaterMovies.filter(m => m.id !== movieId));
  };

  const isInWatchLater = (movieId) => 
    watchLaterMovies.some(m => m.id === movieId);

  return (
    <WatchLaterContext.Provider value={{
      watchLaterMovies,
      addToWatchLater,
      removeFromWatchLater,
      isInWatchLater
    }}>
      {children}
    </WatchLaterContext.Provider>
  );
};
