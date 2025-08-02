import React from 'react'
import { useNavigate } from 'react-router-dom'
import "./home.css"
import Navbar from "../../components/Navbar/Navbar"
import hero_title from "../../assets/hero_title.png"
import hero_banner from "../../assets/hero_banner.jpg"
import play_icon from "../../assets/play_icon.png"
import info_icon from "../../assets/info_icon.png"
import TitleCard from '../../components/TitleCards/TitleCard'
import Footer from '../../components/footer/Footer'

const Home = () => {
  const navigate = useNavigate();

  const handlePlayClick = () => {
   
    navigate('/player/550');
  };

  return (
    <div className="home">
      <Navbar />
      <div className="hero">
        <img className="banner-img" src={hero_banner} alt="" />
        <div className="hero-caption">
          <img src={hero_title} alt="" className="caption-img" />
          <p>
            Set in a dystopian city ruled by fear and secrets, "Echoes of the
            Past" follows a former detective who returns from exile to solve one
            final case — a mystery that could either shatter the system or
            consume him whole.
          </p>
          <div className="hero-btns">
            <button className="btn" onClick={handlePlayClick}>
              <img src={play_icon} alt="" />
              Play
            </button>

            <button className="btn dark-btn">
              <img src={info_icon} alt="" />
              More Info
            </button>
          </div>
          <TitleCard />
        </div>
      </div>

      <div className="more-cards">
        <TitleCard title={"Action"} category={"top_rated"} />
        <TitleCard tile={"Only on Netflix"} category={"popular"} />
        <TitleCard title={"Upcoming"} category={"upcoming"} />
        <TitleCard title={"Top Picks for You"} category={"now_playing"} />
      </div>
      <Footer />
    </div>
  );
}

export default Home