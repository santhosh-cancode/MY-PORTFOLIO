import React from 'react';
import { motion } from 'framer-motion';
import {
  IconGitHub,
  IconLinkedIn,
  IconMail,
  IconArrowUp
} from './Icons';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  const footerSocials = [
    {
      name: "GitHub",
      url: "https://github.com/santhosh-cancode",
      icon: <IconGitHub size={18} />,
      color: "#181717"
    },
    {
      name: "LinkedIn",
      url: "https://www.linkedin.com/in/santhosh-s-201951278/",
      icon: <IconLinkedIn size={18} />,
      color: "#0A66C2"
    },
    {
      name: "Email",
      url: "https://mail.google.com/mail/?view=cm&fs=1&to=santhoshsakthivel2705@gmail.com",
      icon: <IconMail size={18} />,
      color: "#EA4335"
    }
  ];

  return (
    <footer className="footer">
      <div className="container footer-container">
        <div className="footer-content">
          <div className="footer-identity">
            <h3 className="footer-name">Santhosh S.</h3>
            <p className="footer-title">Web Application Developer | MCA Graduate</p>
          </div>

          {/* Official Social Brand Icons matching Contact section design */}
          <div className="footer-social-icons">
            {footerSocials.map((item) => (
              <motion.a
                key={item.name}
                href={item.url}
                target={item.url.startsWith('http') ? "_blank" : undefined}
                rel={item.url.startsWith('http') ? "noopener noreferrer" : undefined}
                className="footer-icon-btn"
                title={item.name}
                aria-label={item.name}
                style={{ '--social-color': item.color }}
                whileHover={{ scale: 1.15, y: -2 }}
                whileTap={{ scale: 0.94 }}
                transition={{ type: "spring", stiffness: 400, damping: 17 }}
              >
                {item.icon}
              </motion.a>
            ))}
          </div>

          <div className="footer-actions">
            <motion.button
              onClick={scrollToTop}
              className="back-to-top-btn"
              title="Back to Top"
              aria-label="Back to top"
              whileHover={{ y: -3, scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              transition={{ type: "spring", stiffness: 400, damping: 20 }}
            >
              <IconArrowUp size={18} />
              <span>Back to Top</span>
            </motion.button>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="footer-copyright">
            &copy; {new Date().getFullYear()} Santhosh S. All rights reserved.
          </p>
          <p className="footer-subtext">
            Crafted with React.js & modern web standards • MCA Graduate Portfolio
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
