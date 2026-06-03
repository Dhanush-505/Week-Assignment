
import logo from "../assets/logo-1.png";

import {
  FaFacebookF,
  FaInstagram,
  FaPhoneAlt,
  FaMapMarkerAlt,
  FaEnvelope,
} from "react-icons/fa";

import { FaXTwitter } from "react-icons/fa6";

export function Footer() {
  return (
    <footer className="footer">

      <div className="footer-logo">
        <img src={logo} alt="Bakery Logo" />
      </div>

      <div className="footer-content">

        <div className="footer-column">
          <h3>Quick Links</h3>
          <hr />
          <ul>
            <li>About Us</li>
            <li>Bakery Menu</li>
            <li>Visit Us</li>
            <li>Testimonials</li>
          </ul>
        </div>

        <div className="footer-column">
          <h3>Help</h3>
          <hr />
          <ul>
            <li>FAQs</li>
            <li>Allergens</li>
            <li>Contact Us</li>
            <li>Have Your Say</li>
          </ul>
        </div>

        <div className="footer-column">
          <h3>Get In Touch</h3>
          <hr />

          <p>
            <FaMapMarkerAlt className="icon" />
            Jagannaickpur,Kakinada,Andhra Pradesh, India.
          </p>

          <p>
            <FaEnvelope className="icon" />
            AtoZbakery@gmail.com
          </p>

          <p>
            <FaPhoneAlt className="icon" />
            +91 12345 67890
          </p>
        </div>

        <div className="footer-column">
          <h3>Subscribe</h3>
          <hr />

          <input
            type="email"
            placeholder="Enter a valid email address"
          />

          <button>SEND A MESSAGE</button>
        </div>

      </div>

      <div className="footer-social">
        <p>
          Images from <span>Pinterest</span>
        </p>

        <div className="social-icons">
          <FaFacebookF />
          <FaXTwitter />
          <FaInstagram />
        </div>
      </div>

      <div className="footer-bottom">
        <p>
          This site was created By  Mosa Dhanush
        </p>
      </div>

    </footer>
  );
}