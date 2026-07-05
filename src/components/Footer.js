import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">

      <div className="footer-top">
        <button
          className="backToTop"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
          Back to Top
        </button>
      </div>

      <div className="footer-content">

        <div>
          <h3>Get to Know Us</h3>
          <p>About Us</p>
          <p>Careers</p>
          <p>Contact</p>
        </div>

        <div>
          <h3>Shopping</h3>
          <p>Electronics</p>
          <p>Fashion</p>
          <p>Books</p>
        </div>

        <div>
          <h3>Help</h3>
          <p>Customer Service</p>
          <p>Returns</p>
          <p>Privacy Policy</p>
        </div>

      </div>

      <div className="copyright">
        © 2026 Amazon Clone | Built using React + Spring Boot
      </div>

    </footer>
  );
}

export default Footer;