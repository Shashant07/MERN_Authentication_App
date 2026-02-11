import React from "react";
import "../styles/Footer.css";
import { Link } from "react-router-dom";

// Social icons
import git from "../assets/git.png";
import linkedin from "../assets/linkedin.png";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        {/* Updated Left Corner */}
        <div className="footer-logo animated-logo">
          <div className="logo-heading">
            <h2>MERN Stack Authentication System</h2>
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

            <Link to="https://in.linkedin.com/in/shashant07" target="_blank" className="social-link">
              <img src={linkedin} alt="LinkedIn" />
            </Link>
            <Link to="https://github.com/Shashant07" target="_blank" className="social-link">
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
