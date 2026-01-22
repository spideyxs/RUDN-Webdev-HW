import styles from './GalleryItem.module.css';

interface GalleryItemProps {
  image: string;
}

const GalleryItem = ({ image }: GalleryItemProps) => {
  const imageSrc = image;
  const altText = 'Gallery item';
  
  return (
    <div className={styles.item}>
      <img src={imageSrc} alt={altText} />
    </div>
  );
};

export default GalleryItem;
