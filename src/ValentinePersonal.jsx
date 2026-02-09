import React, { useState } from "react";
import "./ValentinePersonal.scss";
 
function ValentinePersonal() {
  const [showLove, setShowLove] = useState(false);
 
  return (
    <div className="valentine-container">
      <div className="card">
        <h1 className="heading">
          Happy Valentine's Day ❤️
        </h1>
 
        <h2 className="names">
          Natarajan 💕 Vasuki
        </h2>
 
        <p className="main-message">
          My dearest Natarajan,  
          From the moment you came into my life,  
          everything became more beautiful.  
          You are my strength, my happiness,  
          and my forever love.
        </p>
 
        <button
          className="love-btn"
          onClick={() => setShowLove(true)}
        >
          Open My Heart 💌
        </button>
 
        {showLove && (
          <div className="love-note">
            I promise to stand beside you,
            laugh with you,
            grow with you,
            and love you endlessly. 💖  
            Forever yours,  
            Vasuki ❤️
          </div>
        )}
 
        <div className="floating-hearts">
          <span>❤️</span>
          <span>💕</span>
          <span>💖</span>
          <span>💘</span>
        </div>
      </div>
    </div>
  );
}
 
export default ValentinePersonal;