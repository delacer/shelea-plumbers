
import { Link } from "react-router-dom";
import {
  Phone,
  Mail,
  MapPin,
  MessageCircle,
  ArrowUpRight
} from "lucide-react";
import "./Footer.css";

const phoneNumber = "27729336594";

const whatsappLink = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(
  "Hello Shelea Plumbers, I would like to make a plumbing enquiry."
)}`;

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div className="footer-container">
          <div className="footer-brand">
            <Link to="/" className="footer-logo">
              <span className="footer-logo-mark">S</span>
              <span>
                <strong>SHELEA</strong>
                <small>PLUMBERS</small>
              </span>
            </Link>

            <p>
              Plumbing services for homes, businesses and new-build
              projects in Cape Town and surrounding areas.
            </p>

            <a
              href={whatsappLink}
              target="_blank"
              rel="noreferrer"
              className="footer-whatsapp"
            >
              <MessageCircle size={18} />
              Enquire on WhatsApp
              <ArrowUpRight size={16} />
            </a>
          </div>

          <div className="footer-column">
            <h3>Quick Links</h3>
            <Link to="/">Home</Link>
            <Link to="/about">About Us</Link>
            <Link to="/services">Our Services</Link>
            <Link to="/contact">Contact Us</Link>
          </div>

          <div className="footer-column">
            <h3>Our Services</h3>
            <Link to="/services/general-plumbing">General Plumbing</Link>
            <Link to="/services/emergency-plumbing">Emergency Plumbing</Link>
            <Link to="/services/leak-detection">Leak Detection</Link>
            <Link to="/services/blocked-drains">Blocked Drains</Link>
            <Link to="/services/geyser-services">Geyser Services</Link>
            <Link to="/services/new-build-plumbing">New-Build Plumbing</Link>
            <Link to="/services/commercial-plumbing">Commercial Plumbing</Link>
          </div>

          <div className="footer-column footer-contact">
            <h3>Get in Touch</h3>

            <a href="tel:+27729336594">
              <Phone size={17} />
              +27 72 933 6594
            </a>

            <a href="mailto:sheleaplumbers@gmail.com">
              <Mail size={17} />
              sheleaplumbers@gmail.com
            </a>

            <p>
              <MapPin size={17} />
              Cape Town, Western Cape, South Africa
            </p>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="footer-container footer-bottom-content">
          <p>
            © {new Date().getFullYear()} Shelea Plumbers. All rights reserved.
          </p>
          <p>Serving Cape Town and surrounding areas.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
