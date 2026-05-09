import React from 'react';
import styles from './Hero.module.css';
import heroArt from '../../assets/main_pp.jpg';

const Hero: React.FC = () => {
  return (
    <section id="home" className={styles.hero}>
      <div className={styles.blob1}></div>
      <div className={styles.blob2}></div>
      <div className={`container ${styles.heroContainer}`}>
        <div className={styles.content}>
          <h1 className={styles.title}>Welcome to Ms. Hey's Art Studio!</h1>
          <p className={styles.subtitle}>
            Where creativity knows no bounds and every student is an artist.
            Come learn about color, media, and imagination.
          </p>
          <div className={styles.cta}>
            <a href="#gallery" className={styles.button}>View Gallery</a>
            <a href="#about" className={styles.buttonSecondary}>About Me</a>
          </div>
        </div>
        <div className={styles.imagePlaceholder}>
          <div className={styles.artCard}>
             <div className={styles.artInner}>
                <img src={heroArt} alt="Abstract Art" className={styles.heroImage} />
             </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
