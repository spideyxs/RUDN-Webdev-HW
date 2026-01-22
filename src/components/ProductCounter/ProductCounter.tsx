import styles from './ProductCounter.module.css';

interface ProductCounterProps {
  quantity: number;
  totalPrice: number;
  onDecrease: () => void;
  onIncrease: () => void;
}

const ProductCounter = ({ quantity, totalPrice, onDecrease, onIncrease }: ProductCounterProps) => {
  const priceText = `${totalPrice} ₽`;
  const quantityValue = quantity;
  
  return (
    <div className={styles.counter}>
      <div className={styles.controls}>
        <button className={styles.button} onClick={onDecrease} type="button">
          -
        </button>
        <span className={styles.quantity}>{quantityValue}</span>
        <button className={styles.button} onClick={onIncrease} type="button">
          +
        </button>
      </div>
      <div className={styles.total}>{priceText}</div>
    </div>
  );
};

export default ProductCounter;
