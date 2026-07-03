import React, { useEffect, useRef, useState } from 'react'
import './TitleCard.css'
import Cards from '../../assets/cards/Cards_data'
import { useNavigate } from 'react-router-dom'

const TitleCard = ({title, category, isFeatured}) => {
  const navigate = useNavigate()
  const cardsRef = useRef(null)

  const handleCardClick = (cardId) => {
    navigate(`/player/${cardId}`)
  }

  const handleWheel = (event) => {
    event.preventDefault()
    if (cardsRef.current) {
      cardsRef.current.scrollLeft += event.deltaY
    }
  }

  useEffect(() => {
    const ref = cardsRef.current
    if (!ref) return

    ref.addEventListener('wheel', handleWheel, { passive: false })
    return () => ref.removeEventListener('wheel', handleWheel)
  }, [])

  return (
    <div className={`titleCard ${isFeatured ? 'featured' : ''}`}>
      {title && <h2>{title}</h2>}
      <div className="card-list" ref={cardsRef}>
        {Cards.map((card, index) => {
          return (
            <div 
              className={`card ${isFeatured && index === 0 ? 'featured-card' : ''}`}
              key={index}
              onClick={() => handleCardClick(index)}
            >
              <img src={card.image} alt={card.name} />
              <p>{card.name}</p>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default TitleCard;