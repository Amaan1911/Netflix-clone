import React, {useEffect, useRef} from "react";
import { useNavigate } from "react-router-dom";
import { useWatchLater } from "../../context/WatchLaterContext";
import "./navbar.css";
// import { useNavigate } from "react-router-dom";

const Navbar = () => {
  const navRef = useRef();
  const navigate = useNavigate();
  const { watchLaterMovies } = useWatchLater();

  useEffect(()=>{
    window.addEventListener("scroll",()=>{
      if(window.scrollY>=80){
        navRef.current.classlist.add('nav-dark')
      }
       else {
          navRef.current.classlist.remove("nav-dark");
        }
      }
    )  },[])

  const handleWatchLaterClick = () => {
    navigate('/watch-later');
  };

  return (
    <div ref={navRef} className="navbar">
      <div className="navbar-left">
        <img
          id="logo"
          src="https://pngimg.com/uploads/netflix/netflix_PNG25.png"
          alt=""
        />
        <ul>
          <li onClick={() => navigate("/")}>Home</li>
          <li>Tv Shows</li>
          <li>Movies</li>
          <li>New & Popular</li>
          <li>My Lists</li>
          <li>Browse by languages</li>
        </ul>
      </div>
      <div className="navbar-right">
        <span className="icons material-symbols-outlined">search</span>
        <p>Children</p>

        {/* <span class="material-symbols-outlined">notifications_active</span> */}
        <i className=" icons fas fa-bell"></i>

        <button className="watch-later-nav-btn" onClick={handleWatchLaterClick}>
          Watch Later
          {watchLaterMovies.length > 0 && (
            <span className="watch-later-count">{watchLaterMovies.length}</span>
          )}
        </button>

        <div className="navbar-profile">
          <img
            className="profile"
            style={{ height: "50px" }}
            src="https://wallpapers.com/images/hd/netflix-profile-pictures-1000-x-1000-qo9h82134t9nv0j0.jpg"
            alt=""
          />
          <i className="fas fa-chevron-down"></i>

          <div className="dropdown">
          <p onClick={() => navigate("/login")}>Sign out of netflix</p>

          </div>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
