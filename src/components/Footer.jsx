import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Printer } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container grid md:grid-cols-3 gap-8 mb-8">
        <div>
          <h3 className="text-xl mb-4" style={{ color: 'white' }}>Vaimar Healthcare</h3>
          <p className="mb-4 text-sm" style={{ color: 'rgba(255, 255, 255, 0.8)' }}>
            Revolutionizing Healthcare through compassionate service. Excellent quality healthcare services in order to allow our valued clients to live their best life!
          </p>
          <div className="flex gap-4 font-bold">
            <a href="#">FB</a>
            <a href="#">TW</a>
            <a href="#">IN</a>
            <a href="#">IG</a>
            <a href="#">YT</a>
          </div>
        </div>

        <div>
          <h3 className="text-xl mb-4" style={{ color: 'white' }}>Quick Links</h3>
          <ul className="flex flex-col gap-2">
            <li><Link to="/">Home</Link></li>
            <li><Link to="/services">Our Healthcare Services</Link></li>
            <li><Link to="/about">About Us</Link></li>
            <li><Link to="/careers">Careers</Link></li>
            <li><Link to="/locations">Locations</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="text-xl mb-4" style={{ color: 'white' }}>Contact Information</h3>
          <ul className="flex flex-col gap-3">
            <li className="flex items-start gap-2 text-sm" style={{ color: 'rgba(255, 255, 255, 0.8)' }}>
              <MapPin size={18} style={{ flexShrink: 0, marginTop: '2px' }} />
              <span>Main office<br/>6050 68th Avenue<br/>Brooklyn Park. 55429, US</span>
            </li>
            <li className="flex items-center gap-2 text-sm" style={{ color: 'rgba(255, 255, 255, 0.8)' }}>
              <Phone size={18} />
              <span>Phone: 952-769-9450</span>
            </li>
            <li className="flex items-center gap-2 text-sm" style={{ color: 'rgba(255, 255, 255, 0.8)' }}>
              <Printer size={18} />
              <span>Fax: 763-521-4223 / 763-208-0690</span>
            </li>
            <li className="flex items-center gap-2 text-sm" style={{ color: 'rgba(255, 255, 255, 0.8)' }}>
              <Mail size={18} />
              <span>Email: vdm.vaimar@gmail.com</span>
            </li>
          </ul>
        </div>
      </div>

      <div style={{ borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '2rem' }}>
        <div className="container flex flex-col md:flex-row justify-between items-center gap-4 text-sm" style={{ color: 'rgba(255, 255, 255, 0.8)' }}>
          <div>&copy; Copyright 2020 - {currentYear} vaimarsuites, LLC</div>
          <div className="flex gap-4">
            <Link to="/terms">Terms & Condition</Link>
            <Link to="/privacy">Privacy Policy</Link>
            <Link to="/disclaimer">Disclaimer</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
