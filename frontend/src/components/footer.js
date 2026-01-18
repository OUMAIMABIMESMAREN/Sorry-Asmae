import React from 'react';
import { Link } from 'react-router-dom';
import './footer.css';

const Footer = () => {
  return (
    <footer className="site-footer">
      <div className="footer-bg-pattern"></div>
      <div className="footer-container">
        {/* Colonne 1 : Logo + Description */}
        <div className="footer-col">
          <div className="footer-brand">
            <div className="footer-logo">
              <span className="footer-logo-getur">GetUr</span>
              <span className="footer-logo-ticket">Ticket</span>
            </div>
            <p>
              The platform connecting event enthusiasts and organizers since 2024.
              Your gateway to the best university and cultural events.
            </p>
            <div className="social-links">
              <a href="https://www.linkedin.com/in/imanechaabani" className="social-icon" aria-label="LinkedIn">
                <svg
                  className="social-icon"
                  viewBox="0 0 24 24"
                  width="22"
                  height="22"
                  fill="currentColor"
                >
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.3 3.3 0 0 0-3.3-3.3c-.9 0-1.7.3-2.2.9v-.9h-2.5v8.6h2.6v-4.8c0-.8.7-1.5 1.5-1.5s1.5.7 1.5 1.5v4.8h2.6M6.9 8.3a1.7 1.7 0 0 0 1.7-1.7A1.7 1.7 0 0 0 6.9 5a1.7 1.7 0 0 0-1.7 1.6 1.7 1.7 0 0 0 1.7 1.7m1.4 10.2v-8.6H5.5v8.6h2.8z" />
                </svg>
              </a>

              <a href="https://www.instagram.com/imene.chaabani/" className="social-icon" aria-label="Instagram">
                <svg
                  className="social-icon"
                  viewBox="0 0 24 24"
                  width="22"
                  height="22"
                  fill="currentColor"
                >
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z" />
                </svg>
              </a>

              <a href="https://www.facebook.com/imanechaabani" className="social-icon" aria-label="Facebook">
                <svg
                  className="social-icon"
                  viewBox="0 0 24 24"
                  width="22"
                  height="22"
                  fill="currentColor"
                >
                  <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c5.05-.5 9-4.76 9-9.95z" />
                </svg>
              </a>
            </div>
          </div>
        </div>

        {/* Colonne 2 : Liens rapides */}
        <div className="footer-col">
          <h4>Navigation</h4>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/about">About</Link></li>
            <li><Link to="/helpcenter">Help Center</Link></li>
          </ul>
        </div>

        {/* Colonne 3 : Contact */}
        <div className="footer-col">
          <h4>Contact</h4>
          <ul>
            <li>contact@geturticket.com</li>
            <li>‪+212 7 62 55 08 26‬</li>
            <li>Faculty of Sciences, Agadir - Morocco</li>
          </ul>
        </div>

        {/* Colonne 4 - Newsletter */}
        <div className="footer-col">
          <h4>Newsletter</h4>
          <form className="newsletter-form">
            <input
              type="email"
              placeholder="Your email"
              className="newsletter-input"
              required
            />
            <button type="submit" className="newsletter-btn">
              Subscribe
            </button>
          </form>
        </div>
      </div>

      {/* Footer bottom */}
      <div className="footer-bottom">
        <p className="copyright">© 2025 GetUrTicket - All rights reserved</p>
        <div className="legal-links">
          <a href="/privacy">Privacy</a>
          <a href="/terms">Terms</a>
          <a href="/cookies">Cookies</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;