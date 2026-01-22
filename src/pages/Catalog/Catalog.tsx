import styles from './Catalog.module.css';
import ProductGrid from '../../components/ProductGrid/ProductGrid';

const Catalog = () => {
  const headingText = 'Для любых событий и дорогих вам людей';
  
  return (
    <section className={styles.catalog}>
      <div className={styles.container}>
        <div className={styles.section}>
          <h2 className={styles.heading}>{headingText}</h2>
          <ProductGrid />
        </div>
      </div>
    </section>
  );
};

export default Catalog;
