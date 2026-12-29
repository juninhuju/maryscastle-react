function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner container-fluid">
        <div className="footer-identity">
          <span className="footer-kicker">Entre no universo</span>
          <strong>O Castelo das Marias</strong>
          <span>Fantasia, mistério e o abismo da alma.</span>
        </div>
        <nav className="footer-links" aria-label="Redes sociais e contato">
            <a
              className="footer-link"
              href="/#compra-livro"
              aria-label="Ir para a seção de compra do livro"
              title="Comprar o livro"
            >
              <svg
                className="footer-icon footer-icon-cart"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path d="M3 4h2l2.2 10.1a2 2 0 0 0 2 1.6h8.5a2 2 0 0 0 1.9-1.4L21 8H6" />
                <circle cx="10" cy="19" r="1.25" />
                <circle cx="18" cy="19" r="1.25" />
              </svg>
            </a>
            <a
              className="footer-link"
              href="https://www.instagram.com/ocastelodasmarias/"
              target="_blank"
              rel="noreferrer me"
              aria-label="Instagram: @ocastelodasmarias"
              title="Instagram: @ocastelodasmarias"
            >
              <svg className="footer-icon" viewBox="0 0 24 24" aria-hidden="true">
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle className="footer-icon-dot" cx="18" cy="6" r="1" />
              </svg>
            </a>
            <a
              className="footer-link"
              href="https://www.tiktok.com/@ocastelodasmariaslivro/"
              target="_blank"
              rel="noreferrer me"
              aria-label="TikTok: @ocastelodasmariaslivro"
              title="TikTok: @ocastelodasmariaslivro"
            >
              <svg
                className="footer-icon footer-icon-tiktok"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path d="M19.6 8.1a7.1 7.1 0 0 1-4.3-1.4v8.1a6.1 6.1 0 1 1-5.3-6.1v3.4a2.8 2.8 0 1 0 1.9 2.7V2.5h3.4c.2 2.4 1.8 4.3 4.3 4.6v3.4Z" />
              </svg>
            </a>
            <a
              className="footer-link"
              href="https://www.youtube.com/@ocastelodasmarias"
              target="_blank"
              rel="noreferrer me"
              aria-label="YouTube: @ocastelodasmarias"
              title="YouTube: @ocastelodasmarias"
            >
              <svg className="footer-icon" viewBox="0 0 24 24" aria-hidden="true">
                <rect x="2.5" y="5" width="19" height="14" rx="4" />
                <polygon
                  className="footer-icon-dot"
                  points="10,8.75 16,12 10,15.25"
                />
              </svg>
            </a>
            <a
              className="footer-link"
              href="https://www.facebook.com/ocastelodasmariaslivro/"
              target="_blank"
              rel="noreferrer me"
              aria-label="Facebook: @ocastelodasmariaslivro"
              title="Facebook: @ocastelodasmariaslivro"
            >
              <svg
                className="footer-icon footer-icon-facebook"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path d="M13.5 22v-8.2h2.8l.4-3.2h-3.2v-2c0-.9.3-1.5 1.6-1.5h1.7V4.2c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.2H7.3v3.2h2.8V22h3.4Z" />
              </svg>
            </a>
            <a
              className="footer-link"
              href="mailto:ocastelodasmarias@gmail.com"
              aria-label="Enviar e-mail para ocastelodasmarias@gmail.com"
              title="E-mail: ocastelodasmarias@gmail.com"
            >
              <svg className="footer-icon" viewBox="0 0 24 24" aria-hidden="true">
                <rect x="3" y="5" width="18" height="14" rx="2" />
                <path d="m4 7 8 6 8-6" />
              </svg>
            </a>
        </nav>
        <div className="footer-bottom">
          <p className="copyright">
            © {new Date().getFullYear()} O Castelo das Marias. Todos os direitos
            reservados.
          </p>
          <span className="footer-credit">Por Junior Cristovam</span>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
