import React, { useState } from "react";
import styles from "./photo.module.css";

function LikeAndDislike() {
  const [isGreen, setIsGreen] = useState(false);
  const [isRed, setIsRed] = useState(false);

  const handleGreenButtonClick = () => {
    if (isRed) {
      setIsRed(false);
    }
    setIsGreen(!isGreen);
  };

  const handleRedButtonClick = () => {
    if (isGreen) {
      setIsGreen(false);
    }
    setIsRed(!isRed);
  };

  return (
    <div className={styles.both}>
      <div className={styles.emojiContainer}>
        <span className={styles.emoji}>😊</span>
        <button
          className={`${styles.btnn} ${isGreen ? styles.green : ""} ${
            isGreen ? styles.clicked : ""
          }`}
          onClick={handleGreenButtonClick}
        >
          <i
            className={`fa fa-thumbs-up fa-lg ${
              isGreen ? styles.clicked2 : ""
            }`}
            aria-hidden="true"
          ></i>
        </button>
      </div>
      <div className={styles.emojiContainer}>
        <span className={styles.emoji}>😭</span>
        <button
          className={`${styles.btnn} ${isRed ? styles.red : ""} ${
            isRed ? styles.clicked : ""
          }`}
          onClick={handleRedButtonClick}
        >
          <i
            className={`fa fa-thumbs-down fa-lg ${
              isRed ? styles.clicked2 : ""
            }`}
            aria-hidden="true"
          ></i>
        </button>
      </div>
    </div>
  );
}

export default LikeAndDislike;
