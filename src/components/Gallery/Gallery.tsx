import React from 'react';
import styles from './Gallery.module.css';

// Import images
import momImg from '../../assets/mom.jpg';
import skullImg from '../../assets/skull.jpg';
import ceramicsImg from '../../assets/ceramics.jpg';
import headImg from '../../assets/head.jpg';
import vasesImg from '../../assets/vases.jpg';
import planeImg from '../../assets/plane (1).jpg';
import charcoalImg from '../../assets/charcoal_still.jpg';
import paintImg from '../../assets/paint_still.jpg';
import bearsImg from '../../assets/bears.jpg';
import stickyImg from '../../assets/sticky_note.jpg';
import collageImg from '../../assets/collage.jpg';
import handImg from '../../assets/hand_print.jpg';

interface Artwork {
  id: number;
  title: string;
  category: string;
  image: string;
}

const artworks: Artwork[] = [
  { id: 1, title: 'Portrait', category: 'Acrylic', image: momImg },
  { id: 2, title: 'Anatomy in Ink', category: 'Woodcut', image: skullImg },
  { id: 3, title: 'Handcrafted Ceramics', category: 'Ceramics', image: ceramicsImg },
  { id: 4, title: 'Sculptural Form', category: 'Ceramics', image: headImg },
  { id: 5, title: 'Vase Series', category: 'Ceramics', image: vasesImg },
  { id: 6, title: 'Self Portrait', category: 'Charcoal', image: planeImg },
  { id: 7, title: 'Still Life Study', category: 'Charcoal', image: charcoalImg },
  { id: 8, title: 'Still Life Study', category: 'Oil Paint', image: paintImg },
  { id: 9, title: 'Frankenstein', category: 'Oil Paint', image: bearsImg },
  { id: 10, title: 'Sticky Notes', category: 'Mixed Media', image: stickyImg },
  { id: 11, title: 'Collage', category: 'Mixed Media', image: collageImg },
  { id: 12, title: 'Hand Print', category: 'Woodcut', image: handImg },

];

const Gallery: React.FC = () => {
  return (
    <section id="gallery" className={styles.gallery}>
      <div className="container">
        <div className={styles.header}>
          <h2 className={styles.title}>Artist Gallery</h2>
          <p className={styles.subtitle}>A collection of works exploring photorealism, ceramics, and mixed media.</p>
        </div>
        <div className={styles.grid}>
          {artworks.map((art) => (
            <div key={art.id} className={styles.card}>
              <div className={styles.artFrame}>
                 <img src={art.image} alt={art.title} className={styles.artImage} />
              </div>
              <div className={styles.cardInfo}>
                <h3 className={styles.artTitle}>{art.title}</h3>
                <span className={styles.category}>{art.category}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;
