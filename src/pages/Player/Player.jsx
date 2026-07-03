import React from 'react'
import './Player.css'
import { useNavigate, useParams } from 'react-router-dom'
import Cards from '../../assets/cards/Cards_data'
import back_arrow from '../../assets/Back_arrow_icon.png'

const Player = () => {
  const navigate = useNavigate()
  const { id } = useParams()
  
  const movie = Cards[id]
  
  if (!movie) {
    return (
      <div className="player">
        <img src={back_arrow} alt="Back" className="back-arrow" onClick={() => navigate('/')} />
        <p style={{color: '#fff'}}>Movie not found</p>
      </div>
    )
  }

  return (
    <div className="player">
      <img src={back_arrow} alt="Back" className="back-arrow" onClick={() => navigate('/')} />
      <iframe width='90%' height='90%'
      src='https://www.youtube.com/watch?v=pK0dr5wZ0bk'
      title='trailer' frameBorder='0' allowFullScreen></iframe>
      <div className='player-info'>
        <p><strong>Release Date:</strong> {movie.releaseDate}</p>
        <p><strong>Title:</strong> {movie.name}</p>
        <p><strong>Genre:</strong> {movie.type}</p>
      </div>
    </div>
  )
}

export default Player;