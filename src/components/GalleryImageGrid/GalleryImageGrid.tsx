import styles from './GalleryImageGrid.module.css';
import GalleryItem from '../GalleryItem/GalleryItem';
import { galleryImages } from '../../data/galleryImages';

const GalleryImageGrid = () => {
  const imagesList = galleryImages;
  
  return (
    <div className={styles.grid}>
      {imagesList.map((item) => {
        const imageId = item.id;
        const imageSrc = item.src;
        return (
          <GalleryItem key={imageId} image={imageSrc} />
        );
      })}
    </div>
  );
};

export default GalleryImageGrid;
