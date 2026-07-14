import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.content}>
          <div>
            <h3 className={styles.title}>PortfolioMarket</h3>
            <p className={styles.desc}>Your destination to find the best digital projects and services.</p>
          </div>
          <div>
            <h4 className={styles.subtitle}>Useful Links</h4>
            <ul className={styles.links}>
              <li><a href="/">Home</a></li>
              <li><a href="/products">Products</a></li>
              <li><a href="/sobre">About</a></li>
            </ul>
          </div>
        </div>
        <div className={styles.bottom}>
          <p>&copy; {new Date().getFullYear()} PortfolioMarket. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
