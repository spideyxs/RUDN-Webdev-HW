import styles from './ProductGrid.module.css';
import ProductCard from '../ProductCard/ProductCard';
import { products } from '../../data/products';

const ProductGrid = () => {
  const productsList = products;
  
  return (
    <div className={styles.grid}>
      {productsList.map((product) => {
        const productId = product.id;
        return (
          <ProductCard key={productId} product={product} />
        );
      })}
    </div>
  );
};

export default ProductGrid;
