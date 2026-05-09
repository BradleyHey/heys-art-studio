import React from 'react';
import styles from './Header.module.css';

const Header: React.FC = () => {
  return (
    <header className={styles.header}>
      <div className={`container ${styles.headerContainer}`}>
        <div className={styles.logo}>
          <svg width="40" height="40" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
            <path d="M12,2C6.49,2,2,6.49,2,12s4.49,10,10,10c1.38,0,2.5-1.12,2.5-2.5c0-0.61-0.23-1.21-0.64-1.67 c-0.08-0.09-0.13-0.21-0.13-0.33c0-0.28,0.22-0.5,0.5-0.5H16c3.31,0,6-2.69,6-6C22,6.04,17.51,2,12,2z M5,11.5c-0.83,0-1.5-0.67-1.5-1.5 s0.67-1.5,1.5-1.5s1.5,0.67,1.5,1.5S5.83,11.5,5,11.5z M9,8c-0.83,0-1.5-0.67-1.5-1.5S8.17,5,9,5s1.5,0.67,1.5,1.5S9.83,8,9,8z M15,8 c-0.83,0-1.5-0.67-1.5-1.5S14.17,5,15,5s1.5,0.67,1.5,1.5S15.83,8,15,8z M19,11.5c-0.83,0-1.5-0.67-1.5-1.5s0.67-1.5,1.5-1.5 s1.5,0.67,1.5,1.5S19.83,11.5,19,11.5z M11.5,20.0c-0.83,0-1.5-0.67-1.5-1.5s0.67-1.5,1.5-1.5s1.5,0.67,1.5,1.5S12.33,20.0,11.5,20.0z"/>
          </svg>
          <span>Ms. Hey</span>
        </div>
        <nav>
          <ul className={styles.navList}>
            <li><a href="#home">Home</a></li>
            <li><a href="#about">About</a></li>
            <li><a href="#lessons">Lessons</a></li>
            <li><a href="#gallery">Gallery</a></li>
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;
