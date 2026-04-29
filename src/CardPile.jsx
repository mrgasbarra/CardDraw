
function CardPile ({ cards }) {
    return (
    <div>
     {/* Card pile */}    
        {cards.map((card, idx) => (
          <img
            key={card.code}
            src={card.image}
            alt={card.code}
            className="card"
          />
        ))}
    
    {/* Initial message */}
      {cards.length === 0 && <p>Draw a Card!</p>}
    </div>
    )
}

export default CardPile