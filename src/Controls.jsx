import './App.css'

function Controls({ autoDraw, isDrawing, shuffleDeck, isShuffling }) {
  return (
    <div>
      <button onClick={autoDraw}>
        {isDrawing ? 'STOP DRAWING' : 'START DRAWING'}
      </button>

      <button onClick={shuffleDeck} disabled={isShuffling}>
        RESHUFFLE
      </button>
    </div>
  )
}

export default Controls