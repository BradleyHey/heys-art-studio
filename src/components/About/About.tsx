import React from 'react';
import styles from './About.module.css';
import profileImg from '../../assets/new_pp.png';

const About: React.FC = () => {
  return (
    <section id="about" className={styles.about}>
      <div className={`container ${styles.aboutContainer}`}>
        <div className={styles.imageWrapper}>
          <div className={styles.profileContainer}>
            <div className={styles.profileCircle}>
               <div className={styles.profileInner}>
                  <img src={profileImg} alt="Ms. Hey" className={styles.profileImage} />
               </div>
            </div>
            <a href="/public/resume.pdf" className={styles.resumeBtn} download>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M19 9H15V3H9V9H5L12 16L19 9ZM5 18V20H19V18H5Z" fill="currentColor"/>
              </svg>
              Download Resume
            </a>
          </div>
        </div>
        <div className={styles.content}>
          <h2 className={styles.title}>Hey, I'm Ms. Hey!</h2>
          <div className={styles.section}>
            <p className={styles.bio}>
              I’m a K–12 art educator with a lifelong passion for creating and sharing art. I’ve spent years developing my skills, and I love helping students grow their own creative abilities. My favorite mediums are oil paint, charcoal, and pencil.
            </p>
          </div>

          <div className={styles.section}>
            <h3 className={styles.subTitle}>Teaching Philosophy</h3>
            <p className={styles.bio}>
              I believe in honoring individuality and preparing students to become independent learners. I want to help students set meaningful goals and develop the confidence to achieve them. Art provides a powerful way to explore emotion, communication, creativity, and personal identity. I strive to build positive relationships with students so they feel safe, supported, and validated in the classroom.
            </p>
          </div>

          <div className={styles.section}>
            <h3 className={styles.subTitle}>Artist Statement</h3>
            <p className={styles.bio}>
              My artwork is closely connected to photorealism. I work with a variety of media, including ceramics and mixed media. I often intensify color to make a piece more visually striking while keeping the form largely realistic. Through this approach, I hope to guide viewers toward seeing what I found special in the original reference.
            </p>
          </div>

          <div className={styles.interests}>
             <span className={styles.interestTag}>Oil Paint</span>
             <span className={styles.interestTag}>Charcoal</span>
             <span className={styles.interestTag}>Pencil</span>
             <span className={styles.interestTag}>Acrylic</span>
             <span className={styles.interestTag}>Ceramics</span>
              <span className={styles.interestTag}>Woodcut</span>
             <span className={styles.interestTag}>Mixed Media</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
