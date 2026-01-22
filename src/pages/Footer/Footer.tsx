import styles from './Footer.module.css';

const Footer = () => {
  const link1 = 'Согласие на обработку данных';
  const link2 = 'Служба поддержки';
  const link3 = 'Политика конфиденциальности';
  const copyrightText = '© nazvaniesaita.ru, 2054 | Название компании или ИП ОГРН 0000000000000';
  
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.links}>
          <a href="#" className={styles.link}>{link1}</a>
          <a href="#" className={styles.link}>{link2}</a>
          <a href="#" className={styles.link}>{link3}</a>
        </div>
        <div className={styles.copyright}>
          {copyrightText}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
