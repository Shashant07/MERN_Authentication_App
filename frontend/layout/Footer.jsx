import React from "react";
import "../styles/Footer.css";
import { Link } from "react-router-dom";

// Social icons
import fb from "../assets/fb.png";
import yt from "../assets/yt.png";
import git from "../assets/git.png";
import linkedin from "../assets/linkedin.png";
import shield from "../assets/shield.svg";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        {/* Updated Left Corner */}
        <div className="footer-logo animated-logo">
          <div className="logo-heading">
            <img
              src={shield}
              alt="Secure"
              className="logo-icon"
            />
            <h2>Secure MERN Auth</h2>
          </div>
          <p>
            Empower your apps with seamless authentication and modern MERN
            security best practices.
          </p>
        </div>

        {/* Social Links */}
        <div className="footer-social">
          <h3>Follow Me</h3>
          <div className="social-icons">

            <Link to="YOUR_LINKEDIN_URL" target="_blank" className="social-link">
              <img src={linkedin} alt="LinkedIn" />
            </Link>
            <Link to="YOUR_GITHUB_URL" target="_blank" className="social-link">
              <img src={git} alt="GitHub" />
            </Link>
          </div>
        </div>
      </div>

      {/* Bottom Line */}
      <div className="footer-bottom">
        <p>&copy; 2026 MERN Stack Authentication System. All Rights Reserved.</p>
        <p>
          Developed by <span className="developer-name">Shashant Pandit</span>
        </p>
      </div>
    </footer>
  );
};

export default Footer;
