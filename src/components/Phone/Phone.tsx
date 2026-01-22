import styles from './Phone.module.css';

const Phone = () => {
  const phoneNumber = '8 (812) 844-95-49';
  
  return <div className={styles.phone}>{phoneNumber}</div>;
};

export default Phone;
