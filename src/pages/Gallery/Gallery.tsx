import styles from './Gallery.module.css';
import GalleryImageGrid from '../../components/GalleryImageGrid/GalleryImageGrid';

const Gallery = () => {
  const titleText = 'Более 3.000 заказов за два года';
  const subtitleText = 'Посмотрите реальные фотографии заказов из нашего Instagram';
  
  return (
    <section className={styles.gallery}>
      <div className={styles.container}>
        <div className={styles.header}>
          <h2 className={styles.title}>{titleText}</h2>
          <p className={styles.subtitle}>{subtitleText}</p>
        </div>
        <div className={styles.wrapper}>
          <GalleryImageGrid />
        </div>
      </div>
    </section>
  );
};

export default Gallery;
