import React, { useEffect, useState } from "react";
import { Navigate, useParams } from "react-router-dom";
import "./player.css"
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

import back_arrow_icon from "../../assets/back_arrow_icon.png";

const player = () => {

  const {id} = useParams();
  const navigate  = useNavigate();
  const { logout } = useAuth();
 
  const [ apiData, setApiData ] = useState({
    name : "",
    key: "",
    published_at: "",
    typeof: ""
  })

  const options = {
    method: 'GET',
    headers: {
      accept: 'application/json',
      Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI5MWNiMmJmMmU5NzUyOGE3OGFiMmE5YTAyZGM3NDUyZiIsIm5iZiI6MTc1Mzg2ODYyNS40OTksInN1YiI6IjY4ODllOTUxNWE2YTk1N2IwZjY5NDQzOSIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.0I58GseQIbkr5PVdnGlRb2Rte3zTGWK-Cmy8r-raBaQ'
    }
  };
  

    useEffect(()=>{
      fetch(`https://api.themoviedb.org/3/movie/${id}/videos?language=en-US`, options)
      .then(res => res.json())
      .then(res => setApiData(res.results[0]))
      .catch(err => console.error(err));
    })


  return (
    <div className="player">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px' }}>
        <img onClick={()=>{
          navigate("/");
        }} src={back_arrow_icon} alt="" />
        <button 
          onClick={() => {
            logout();
            navigate('/');
          }}
          style={{
            background: '#e50914',
            color: 'white',
            border: 'none',
            padding: '8px 16px',
            borderRadius: '4px',
            cursor: 'pointer'
          }}
        >
          Logout
        </button>
      </div>
      <iframe
        width="90%"
        height="90%"
        src={`https://www.youtube.com/embed/${apiData.key}`}
        title="YouTube video player"
        allowfullscreen
        frameborder="0"
      ></iframe>
      <p>{apiData.name}</p>
      <p>{apiData.key}</p>
      <p>{apiData.published_at.slice(0,10)}</p>
    </div>
  );
};

export default player;