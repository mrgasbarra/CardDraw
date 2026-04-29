import { useState, useEffect, useRef } from 'react'
import axios from 'axios'
import Controls from './Controls'
import CardPile from './CardPile'
import './App.css'

function App() {
  // Stores deck data from the API.
  const [deck, setDeck] = useState(null)

  // Stores all drawn cards.
  const [cards, setCards] = useState([])

  // Tracks whether the shuffle request is running.
  const [isShuffling, setIsShuffling] = useState(false)

  // Tracks whether auto-drawing is active.
  const [isDrawing, setIsDrawing] = useState(false)

  // Stores the interval ID so we can stop auto-drawing later.
  const drawRef = useRef(null)

  // Create a new shuffled deck when the app first loads.
  useEffect(() => {
    async function fetchDeck() {
      try {
        const res = await axios.get(
          'https://deckofcardsapi.com/api/deck/new/shuffle/?deck_count=1'
        )

        setDeck(res.data)
      } catch (err) {
        console.error(err)
      }
    }

    fetchDeck()
  }, [])

  // Draw one card from the current deck.
  const drawCards = async () => {
    if (!deck) return

    // Stop auto-drawing when the deck is empty.
    if (deck.remaining === 0) {
      alert('Error: no cards remaining!')
      setIsDrawing(false)
      return
    }

    try {
      const res = await axios.get(
        `https://deckofcardsapi.com/api/deck/${deck.deck_id}/draw/?count=1`
      )

      // Add the newly drawn card to the pile.
      setCards(prevCards => [...prevCards, res.data.cards[0]])

      // Update how many cards remain in the deck.
      setDeck(prevDeck => ({
        ...prevDeck,
        remaining: res.data.remaining
      }))
    } catch (err) {
      console.error(err)
    }
  }

  // Toggle auto-drawing on or off.
  const autoDraw = () => {
    setIsDrawing(prevIsDrawing => !prevIsDrawing)
  }

  // Shuffle the current deck and clear the card pile.
  const shuffleDeck = async () => {
    if (!deck) return

    // Stop auto-drawing before shuffling.
    setIsDrawing(false)
    setIsShuffling(true)

    try {
      const res = await axios.get(
        `https://deckofcardsapi.com/api/deck/${deck.deck_id}/shuffle/`
      )

      setDeck(res.data)
      setCards([])
    } catch (err) {
      console.error(err)
    } finally {
      setIsShuffling(false)
    }
  }

  // Start or stop the auto-draw interval when isDrawing changes.
  useEffect(() => {
    if (isDrawing) {
      drawRef.current = setInterval(() => {
        drawCards()
      }, 1000)
    }

    return () => {
      clearInterval(drawRef.current)
    }
  }, [isDrawing])

  return (
    <div>
      <Controls
        autoDraw={autoDraw}
        isDrawing={isDrawing}
        shuffleDeck={shuffleDeck}
        isShuffling={isShuffling}
      />

      <CardPile cards={cards} />
    </div>
  )
}

export default App