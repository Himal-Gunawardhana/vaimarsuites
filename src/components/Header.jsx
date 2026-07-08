import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Our Healthcare Services', path: '/services' },
    { name: 'About', path: '/about' },
    { name: 'Careers', path: '/careers' },
    { name: 'Locations', path: '/locations' },
    { name: 'Contact', path: '/contact' },
  ];

  const isActive = (path) => {
    if (path === '/' && location.pathname !== '/') return false;
    return location.pathname.startsWith(path);
  };

  return (
    <header className="header">
      {/* Top Bar for Socials and Quick Info */}
      <div style={{ backgroundColor: 'var(--color-primary)', color: 'white', padding: '0.5rem 0' }}>
        <div className="container flex justify-between items-center text-sm">
          <div>
            <span>Call Us: 952-769-9450</span>
          </div>
          <div className="flex gap-4">
            <a href="#" className="hover:text-gray-300">FB</a>
            <a href="#" className="hover:text-gray-300">TW</a>
            <a href="#" className="hover:text-gray-300">IN</a>
            <a href="#" className="hover:text-gray-300">IG</a>
            <a href="#" className="hover:text-gray-300">YT</a>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <div className="container flex justify-between items-center" style={{ height: '80px' }}>
        <Link to="/" className="text-2xl font-bold text-primary flex items-center gap-2">
          <img src="/images/logo.png" alt="Vaimar Healthcare Logo" style={{ height: '60px', width: 'auto', objectFit: 'contain' }} />
          Vaimar Healthcare
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex gap-6 items-center" style={{ display: 'none' }}>
          {/* Will use CSS to show this on desktop. Let's add inline styles or update CSS */}
        </nav>
        
        {/* Simple desktop nav with flex */}
        <nav style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }} className="desktop-nav">
          {navLinks.map((link) => (
            <Link 
              key={link.name} 
              to={link.path}
              style={{
                fontWeight: isActive(link.path) ? '700' : '500',
                color: isActive(link.path) ? 'var(--color-primary)' : 'var(--color-text-main)',
                transition: 'color 0.2s ease'
              }}
              onMouseOver={(e) => e.target.style.color = 'var(--color-primary-light)'}
              onMouseOut={(e) => e.target.style.color = isActive(link.path) ? 'var(--color-primary)' : 'var(--color-text-main)'}
            >
              {link.name}
            </Link>
          ))}
          <Link to="/apply" className="btn btn-primary" style={{ padding: '0.5rem 1rem', fontSize: '0.875rem' }}>
            Apply Now
          </Link>
        </nav>
      </div>
    </header>
  );
};

export default Header;
