import React from 'react';
import styles from './Lessons.module.css';

// Import images for the 4 lessons
import colorWheelImg from '../../assets/color_wheel.jpg';
import stencilsImg from '../../assets/stencils.jpg';
import journalImg from '../../assets/journal.jpg';
import maskImg from '../../assets/mask.jpg';

interface Lesson {
  id: number;
  title: string;
  description: string;
  image: string;
  documentPath: string;
}

const lessons: Lesson[] = [
  {
    id: 1,
    title: 'Color Wheel',
    description: 'Design your own color wheel and learn how to mix primary and secondary colors.',
    image: colorWheelImg,
    documentPath: '/plans/2nd Grade color wheel .pdf',
  },
  {
    id: 2,
    title: 'Stencil & Street Art',
    description: 'A deep dive into positive and negative space through the creation of custom hand-cut stencils.',
    image: stencilsImg,
    documentPath: '/plans/Stencil Transfer .pdf',
  },
  {
    id: 3,
    title: 'Make your own paper journal',
    description: 'Create paper and sew together your own art journal for the school year.',
    image: journalImg,
    documentPath: '/plans/6th. Creating your own journal:Paper.pdf',
  },
  {
    id: 4,
    title: 'Identity Masks',
    description: 'Learn how to express your self identity through color, texture, and sculpture.',
    image: maskImg,
    documentPath: '/plans/4th-5th. Making Identity Masks.pdf',
  },
];

const Lessons: React.FC = () => {
  return (
    <section id="lessons" className={styles.lessons}>
      <div className="container">
        <div className={styles.header}>
          <h2 className={styles.title}>Lesson Plans</h2>
          <p className={styles.subtitle}>Downloadable resources and guides for students and educators.</p>
        </div>
        <div className={styles.grid}>
          {lessons.map((lesson) => (
            <div key={lesson.id} className={styles.lessonCard}>
              <div className={styles.imageWrapper}>
                <img src={lesson.image} alt={lesson.title} className={styles.lessonImage} />
              </div>
              <div className={styles.content}>
                <h3 className={styles.lessonTitle}>{lesson.title}</h3>
                <p className={styles.description}>{lesson.description}</p>
                <a 
                  href={lesson.documentPath} 
                  className={styles.downloadBtn}
                  download
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M19 9H15V3H9V9H5L12 16L19 9ZM5 18V20H19V18H5Z" fill="currentColor"/>
                  </svg>
                  Download Plan
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Lessons;
