import { socialLinks } from "../data/socialLinks";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer__container">
        <div className="footer__brand">
          <a href="/" className="footer__logo" aria-label="Flow's - Home">
            Flow&apos;s
          </a>
          <p className="footer__credit">
            Crafted with <span className="footer__heart">♥</span> by Umer Memon
          </p>
        </div>

        <nav className="footer__nav" aria-label="Footer navigation">
          <ul className="footer__social-list">
            {socialLinks.map((link) => (
              <li key={link.name}>
                <a
                  href={link.url}
                  className="footer__social-link"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={link.name}
                >
                  <link.icon className="footer__social-icon" />
                  <span className="footer__social-text">{link.name}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="footer__copyright">
          <p>&copy; {currentYear} Flow&apos;s. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
