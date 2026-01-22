import styles from './Header.module.css';
import ShopName from '../../components/ShopName/ShopName';
import Address from '../../components/Address/Address';
import Phone from '../../components/Phone/Phone';

const Header = () => {
  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <ShopName />
        <div className={styles.contacts}>
          <Address />
          <Phone />
        </div>
      </div>
    </header>
  );
};

export default Header;
