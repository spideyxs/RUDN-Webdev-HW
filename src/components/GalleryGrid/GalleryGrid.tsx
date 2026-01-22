import styles from './GalleryGrid.module.css';
import GalleryItem from '../GalleryItem/GalleryItem';
import { galleryImages } from '../../data/galleryImages';

function GalleryGrid() {
  return (
    <div className={styles.grid}>
      {galleryImages.map((item) => (
        <GalleryItem key={item.id} image={item.src} />
      ))}
    </div>
  );
}

export default GalleryGrid;
