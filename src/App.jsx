import React, { useState } from 'react'
import './App.css'

function App() {
  const [clickCount, setClickCount] = useState(0)

  const handleClick = () => {
    setClickCount(clickCount + 1)
  }

  return (
    <div className="app">
      <h1>React Button App</h1>
      <button 
        className="round-button"
        onClick={handleClick}
      >
        CLICK
      </button>
      <p className="click-counter">
        Button clicked: {clickCount} {clickCount === 1 ? 'time' : 'times'}
      </p>
    </div>
  )
}

export default App