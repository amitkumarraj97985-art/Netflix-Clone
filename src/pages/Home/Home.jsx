import React from 'react'
import './Home.css'
import Navbar from '../../component/Navbar/Navbar'
import hero_image from '../../assets/hero_image.jpg'
import hero_title from '../../assets/hero_title.png'
import play_icon from '../../assets/play_icon.png'
import info_icon from '../../assets/info_icon.png'
import TitleCards from '../../component/TitleCards/TitleCard'
import Footer from '../../component/Footer/Footer'

const Home = () => {
  return (
    <div className="home">
      <Navbar />
      <div className="hero">
        <img src={hero_image} alt="" className="banner-img" />
        <div className="hero-caption">
          <img src={hero_title} alt="" className="Caption-img" />
          <p>Discovering his ties to a secret ancient order, a young man living in modern Istanbul 
            embarks on a quest to save the city from an immortal enemy.
          </p>
          <div className="hero-buttons">
            <button className="btn"><img src={play_icon} alt="Play" />Play</button>
            <button className="btn dark-btn"><img src={info_icon} alt="Info" />More Info</button>
          </div>
        </div>
      </div>
      <div className="more-cards">
        <TitleCards title={"Popular on Netflix"} isFeatured={true} />
        <TitleCards title={"Trending Now"} />
        <TitleCards title={"Watch Again"} />
        <TitleCards title={"Only on Netflix"} />
      </div>
      <Footer />
    </div>
  )
}

export default Home;