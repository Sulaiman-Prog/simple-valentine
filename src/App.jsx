import { useState } from 'react'
import JSConfetti from 'js-confetti'
import './App.css'

function App() {
  const [isExpanded, setIsExpanded] = useState(false);
  const jsConfetti = new JSConfetti();

  const handleBloom = () => {
    setIsExpanded(true);
    // Throw some initial sparkles
    jsConfetti.addConfetti({
      emojis: ['✨', '🌸', '💖'],
      confettiNumber: 30,
    });
  };

  const handleYes = () => {
    jsConfetti.addConfetti();
    alert("Yay! You just made my day! ❤️");
  };

  return (
    <div className="bloom-container">
      {!isExpanded ? (
        // STATE 1: The Tiny Pulsing Heart
        <div className="seed-wrapper" onClick={handleBloom}>
          <div className="pulse-heart">❤️</div>
          <p className="click-hint">Click to open</p>
        </div>
      ) : (
        // STATE 2: The Full Message Card
        <div className="message-card">
          <div className="heart-bg">❤️</div>
          <div className="text-content">
            <h2 className="dear-name">Hey Precious,</h2>
            <p className="heartfelt-note">
              I wanted to do something a little different to tell you how much I care about you. 
              You're the best part of my every day, and I'm so lucky to have you.
            </p>
            <h1 className="main-question">Will you be my Valentine?</h1>
            <button className="yes-button" onClick={handleYes}>YES! ❤️</button>
          </div>
        </div>
      )}
    </div>
  )
}

export default App