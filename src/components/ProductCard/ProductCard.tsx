import { useState } from 'react';
import styles from './ProductCard.module.css';
import ProductCounter from '../ProductCounter/ProductCounter';
import type { Product } from '../../data/products';

interface ProductCardProps {
  product: Product;
}

const ProductCard = ({ product }: ProductCardProps) => {
  const [quantity, setQuantity] = useState<number>(0);

  const handleOrderClick = () => {
    const newQuantity = 1;
    setQuantity(newQuantity);
  };

  const handleDecrease = () => {
    const currentQuantity = quantity;
    if (currentQuantity > 0) {
      const newQuantity = currentQuantity - 1;
      setQuantity(newQuantity);
    }
  };

  const handleIncrease = () => {
    const currentQuantity = quantity;
    const newQuantity = currentQuantity + 1;
    setQuantity(newQuantity);
  };

  const itemPrice = product.price;
  const itemCount = quantity;
  const totalPrice = itemCount * itemPrice;
  const hasItems = itemCount > 0;
  
  const productName = product.name;
  const productImage = product.image;
  const productDescription = product.description;
  const priceText = `${product.price} ₽/шт.`;

  return (
    <article className={styles.card}>
      <div className={styles.imageWrapper}>
        <figure className={styles.image}>
          <img src={productImage} alt={productName} />
        </figure>
      </div>
      <div className={styles.details}>
        <h3 className={styles.title}>{productName}</h3>
        <p className={styles.description}>{productDescription}</p>
        <footer className={styles.footer}>
          <span className={styles.price}>{priceText}</span>
          {hasItems ? (
            <ProductCounter
              quantity={quantity}
              totalPrice={totalPrice}
              onDecrease={handleDecrease}
              onIncrease={handleIncrease}
            />
          ) : (
            <button className={styles.button} onClick={handleOrderClick}>
              Заказать
            </button>
          )}
        </footer>
      </div>
    </article>
  );
};

export default ProductCard;
