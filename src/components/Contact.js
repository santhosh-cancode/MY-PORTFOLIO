import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  IconGitHub,
  IconLinkedIn,
  IconMail,
  IconGlobe,
  IconPhone,
  IconMapPin
} from './Icons';

const socialLinks = [
  {
    name: "GitHub",
    url: "https://github.com/santhosh-cancode",
    icon: <IconGitHub size={22} />,
    color: "#181717",
    label: "github.com/santhosh-cancode",
    isExternal: true
  },
  {
    name: "LinkedIn",
    url: "https://www.linkedin.com/in/santhosh-s-201951278/",
    icon: <IconLinkedIn size={22} />,
    color: "#0A66C2",
    label: "linkedin.com/in/santhosh-s",
    isExternal: true
  },
  {
    name: "Email",
    url: "https://mail.google.com/mail/?view=cm&fs=1&to=santhoshsakthivel2705@gmail.com",
    icon: <IconMail size={22} />,
    color: "#EA4335",
    label: "santhoshsakthivel2705@gmail.com",
    isExternal: true
  },
  {
    name: "Portfolio",
    url: "https://santhoshinfo.netlify.app/",
    icon: <IconGlobe size={22} />,
    color: "#2563EB",
    label: "santhoshinfo.netlify.app",
    isExternal: true
  },
  {
    name: "Phone",
    url: "tel:+919345706321",
    icon: <IconPhone size={22} />,
    color: "#16A34A",
    label: "+91 9345706321",
    isExternal: false
  }
];

const Contact = () => {
  const [activeTooltip, setActiveTooltip] = useState(null);

  return (
    <section className="contact-section" id="contact">
      <div className="container">
        <motion.div 
          className="section-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <span className="section-subtitle">Get In Touch</span>
          <h2>Contact</h2>
          <div className="underline"></div>
        </motion.div>

        <div className="simple-contact-layout">
          {/* Direct Contact Info */}
          <div className="simple-contact-info">
            <div className="contact-info-row">
              <a 
                href="https://mail.google.com/mail/?view=cm&fs=1&to=santhoshsakthivel2705@gmail.com" 
                target="_blank"
                rel="noopener noreferrer"
                className="contact-info-icon"
                title="Open Gmail to email santhoshsakthivel2705@gmail.com"
                aria-label="Send an email to santhoshsakthivel2705@gmail.com via Gmail"
              >
                <IconMail size={20} />
              </a>
              <div>
                <span className="contact-info-label">Email</span>
                <a 
                  href="https://mail.google.com/mail/?view=cm&fs=1&to=santhoshsakthivel2705@gmail.com" 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-info-value"
                  title="Open Gmail to email santhoshsakthivel2705@gmail.com"
                >
                  santhoshsakthivel2705@gmail.com
                </a>
              </div>
            </div>

            <div className="contact-info-row">
              <span className="contact-info-icon"><IconPhone size={20} /></span>
              <div>
                <span className="contact-info-label">Phone</span>
                <div className="contact-phone-links">
                  <a href="tel:+919345706321" className="contact-info-value">+91 9345706321</a>
                  <span className="sep">•</span>
                  <a href="tel:+916381636361" className="contact-info-value">+91 6381636361</a>
                </div>
              </div>
            </div>

            <div className="contact-info-row">
              <span className="contact-info-icon"><IconMapPin size={20} /></span>
              <div>
                <span className="contact-info-label">Location</span>
                <span className="contact-info-value">Thanjavur, Tamil Nadu, India</span>
              </div>
            </div>
          </div>

          {/* Social Brand Icon Buttons */}
          <div className="simple-social-col">
            <span className="social-col-label">Social & Links</span>
            <div className="simple-social-buttons">
              {socialLinks.map((item) => {
                const isHovered = activeTooltip === item.name;
                return (
                  <div
                    key={item.name}
                    className="social-btn-container"
                    onMouseEnter={() => setActiveTooltip(item.name)}
                    onMouseLeave={() => setActiveTooltip(null)}
                  >
                    <motion.a
                      href={item.url}
                      target={item.isExternal ? "_blank" : undefined}
                      rel={item.isExternal ? "noopener noreferrer" : undefined}
                      className="simple-icon-btn"
                      aria-label={item.name}
                      style={{ '--brand-color': item.color }}
                      whileHover={{ scale: 1.12, y: -3 }}
                      whileTap={{ scale: 0.94 }}
                      transition={{ type: "spring", stiffness: 400, damping: 17 }}
                    >
                      {item.icon}
                    </motion.a>
                    <a
                      href={item.url}
                      target={item.isExternal ? "_blank" : undefined}
                      rel={item.isExternal ? "noopener noreferrer" : undefined}
                      className="simple-btn-title-link"
                    >
                      <span className="simple-btn-title">{item.name}</span>
                    </a>

                    {/* Tooltip on hover */}
                    {isHovered && (
                      <motion.div 
                        className="social-tooltip" 
                        role="tooltip"
                        initial={{ opacity: 0, y: 6, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        transition={{ duration: 0.18 }}
                      >
                        <span className="tooltip-action">{item.name}</span>
                        <span className="tooltip-url">{item.label}</span>
                      </motion.div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
