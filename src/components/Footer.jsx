import './Footer.css';

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="footer-container">
        <div className="footer-content">
          <div className="footer-section">
            <h3 className="footer-title">CareerHub</h3>
            <p className="footer-text">
              Connecting talented professionals with top employers.
            </p>
          </div>
          <div className="footer-section">
            <h4 className="footer-heading">Contact</h4>
            <p className="footer-text">info@careerhub.com</p>
            <p className="footer-text">+1 (555) 123-4567</p>
          </div>
        </div>
        <div className="footer-bottom">
          <p className="footer-copyright">
            © {currentYear} CareerHub. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;

