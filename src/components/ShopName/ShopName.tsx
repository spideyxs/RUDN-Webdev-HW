import styles from './ShopName.module.css';

const ShopName = () => {
  const name = 'Сладкий сундук';
  
  return <h1 className={styles.shopName}>{name}</h1>;
};

export default ShopName;
