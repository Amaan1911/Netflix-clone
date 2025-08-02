import React from 'react'
import "./footer.css"
import youtube_icon from "../../assets/youtube_icon.png"
import facebook_icon from "../../assets/facebook_icon.png"
import instagram_icon from "../../assets/instagram_icon.png"
import twitter_icon from "../../assets/twitter_icon.png"
const Footer = () => {
  return (
    <div className="footer">
      <div className="footer-icons flex">
        <img src={twitter_icon} alt="" />
        <img src={instagram_icon} alt="" />
        <img src={facebook_icon} alt="" />
         <img src={youtube_icon} alt="" />

      </div>
      <ul>
        {/* <li>Audio Description</li>
        <li>Help center</li>
        <li>Gift cards</li>
        <li>Media Centre</li>
        <li>Audio Description</li>
        <li>Help center</li>
        <li>Gift cards</li>
        <li>Media Centre</li><li>Audio Description</li>
        <li>Help center</li>
        <li>Gift cards</li>
        <li>Media Centre</li> */}

<li><a href="#">FAQ</a></li>
  <li><a href="#">Help Center</a></li>
  <li><a href="#">Account</a></li>
  <li><a href="#">Media Center</a></li>
  <li><a href="#">Investor Relations</a></li>
  <li><a href="#">Jobs</a></li>
  <li><a href="#">Ways to Watch</a></li>
  <li><a href="#">Terms of Use</a></li>
  <li><a href="#">Privacy</a></li>
  <li><a href="#">Cookie Preferences</a></li>
  <li><a href="#">Corporate Information</a></li>
  <li><a href="#">Contact Us</a></li>
      </ul>
      <p className='copyright-text'>
        @ 1997-2023 Netflix , Inc.
      </p>
    </div>
  );
}

export default Footer