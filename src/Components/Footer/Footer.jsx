import React from "react";
import { FaFacebookF, FaInstagram, FaTwitter, FaYoutube } from "react-icons/fa";

import styles from "./Footer.module.css";

const Footer = () => {
  const footerLinks = [
    ["Audio Description", "Investor Relations", "Legal Notices"],
    ["Help Centre", "Jobs", "Cookie Preferences"],
    ["Gift Cards", "Terms of Use", "Corporate Information"],
    ["Media Centre", "Privacy", "Contact Us"],
  ];

  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        {/* Social Media Icons */}

        {/* Social Media Icons */}
        <div className={styles.socialIcons}>
          <a
            href="https://www.facebook.com/netflix/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Netflix Facebook"
          >
            <FaFacebookF />
          </a>

          <a
            href="https://www.instagram.com/netflix/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Netflix Instagram"
          >
            <FaInstagram />
          </a>

          <a
            href="https://x.com/netflix"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Netflix X"
          >
            <FaTwitter />
          </a>

          <a
            href="https://www.youtube.com/@Netflix"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Netflix YouTube"
          >
            <FaYoutube />
          </a>
        </div>

        {/* Footer Links */}
        <div className={styles.footerLinks}>
          {footerLinks.map((column, index) => (
            <div className={styles.linkColumn} key={index}>
              {column.map((link, i) => (
                <a href="#" key={i}>
                  {link}
                </a>
              ))}
            </div>
          ))}
        </div>

        {/* Copyright */}
        <p className={styles.copyright}>© 1997-2026 Netflix, Inc.</p>
      </div>
    </footer>
  );
};

export default Footer;
