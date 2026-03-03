import "./Footer.css";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer>
      <div className="container">
        <p>&copy; {currentYear} Siddharam Gurubhetti. All Rights Reserved.</p>

        <div className="footer-top-btn">
          <a href="#home" aria-label="Back to top">
            <i className="fa-solid fa-angles-up"></i>
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
