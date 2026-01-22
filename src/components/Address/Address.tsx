import styles from './Address.module.css';

const Address = () => {
  const city = 'г. Санкт Петербург,';
  const street = 'ул. Куйбышева 31';
  
  return (
    <div className={styles.address}>
      <div className={styles.line}>{city}</div>
      <div className={styles.line}>{street}</div>
    </div>
  );
};

export default Address;
