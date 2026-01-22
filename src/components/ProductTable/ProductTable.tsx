import styles from './ProductTable.module.css';
import ProductCard from '../ProductCard/ProductCard';
import { products } from '../../data/products';

function ProductTable() {
  return (
    <div className={styles.grid}>
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}

export default ProductTable;
