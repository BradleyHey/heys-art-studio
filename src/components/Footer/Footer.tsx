import React from 'react';
import styles from './Footer.module.css';

const Footer: React.FC = () => {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.footerContainer}`}>
        <p>© {new_year} Ms. Hey's Art Studio.</p>
        <div className={styles.socials}>
          <a href="https://www.instagram.com/justmyartsythings/">Instagram</a>
        </div>
      </div>
    </footer>
  );
};

const new_year = new Date().getFullYear();

export default Footer;
