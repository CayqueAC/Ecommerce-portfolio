import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.content}>
          <div>
            <h3 className={styles.title}>PortfolioMarket</h3>
            <p className={styles.desc}>Seu destino para encontrar os melhores projetos e serviços digitais.</p>
          </div>
          <div>
            <h4 className={styles.subtitle}>Links Úteis</h4>
            <ul className={styles.links}>
              <li><a href="/">Início</a></li>
              <li><a href="/products">Produtos</a></li>
              <li><a href="/sobre">Sobre</a></li>
            </ul>
          </div>
        </div>
        <div className={styles.bottom}>
          <p>&copy; {new Date().getFullYear()} PortfolioMarket. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  );
}
