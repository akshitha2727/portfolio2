import React from 'react';
import { Menu, X } from 'lucide-react';

export default function Header({ scrolled }) {
  const [isOpen, setIsOpen] = React.useState(false);

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Education', href: '#education' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <header className={`header ${scrolled ? 'scrolled' : ''}`}>
      <div className="container header-container">
        <a href="#home" className="logo">
          <span className="logo-text">Akshitha</span>
          <span className="logo-dot">.</span>
        </a>
        
        <nav className="desktop-nav">
          <ul>
            {navLinks.map((link) => (
              <li key={link.name}>
                <a href={link.href}>{link.name}</a>
              </li>
            ))}
          </ul>
        </nav>

        <button className="mobile-toggle" onClick={() => setIsOpen(!isOpen)} aria-label="Toggle Menu">
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="mobile-nav">
          <ul>
            {navLinks.map((link) => (
              <li key={link.name}>
                <a href={link.href} onClick={() => setIsOpen(false)}>{link.name}</a>
              </li>
            ))}
          </ul>
        </div>
      )}

      <style>{`
        .header {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          z-index: 100;
          transition: all 0.3s ease;
          padding: 1.5rem 0;
        }
        .header.scrolled {
          background: rgba(10, 22, 18, 0.9);
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
          border-bottom: 1px solid var(--glass-border);
          padding: 1rem 0;
          box-shadow: 0 4px 30px rgba(16, 185, 129, 0.1);
        }
        .header-container {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        .logo {
          font-size: 1.75rem;
          font-weight: 800;
          font-family: var(--font-heading);
          display: flex;
          align-items: center;
          gap: 0.25rem;
          transition: all 0.3s ease;
        }
        .logo-text {
          background: var(--accent-gradient);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          letter-spacing: -0.02em;
          color: var(--accent-1);
        }
        .logo-dot {
          color: var(--accent-2);
          font-size: 2rem;
          animation: pulse 2s infinite;
        }
        .logo:hover {
          transform: scale(1.05);
        }
        .desktop-nav ul {
          display: flex;
          gap: 2rem;
        }
        .desktop-nav a {
          font-size: 0.95rem;
          font-weight: 500;
          opacity: 0.8;
          position: relative;
          padding: 0.5rem 0;
        }
        .desktop-nav a::after {
          content: '';
          position: absolute;
          bottom: 0;
          left: 0;
          width: 0;
          height: 2px;
          background: var(--accent-gradient);
          transition: width 0.3s ease;
        }
        .desktop-nav a:hover::after {
          width: 100%;
        }
        .desktop-nav a:hover {
          opacity: 1;
          color: var(--accent-1);
        }
        .mobile-toggle {
          display: none;
          background: none;
          border: none;
          color: var(--text-primary);
          cursor: pointer;
        }
        .mobile-nav {
          display: none;
          position: absolute;
          top: 100%;
          left: 0;
          width: 100%;
          background: rgba(10, 22, 18, 0.98);
          backdrop-filter: blur(20px);
          border-bottom: 1px solid var(--glass-border);
          padding: 2rem;
        }
        .mobile-nav ul {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }
        .mobile-nav a {
          font-size: 1.25rem;
          font-weight: 500;
        }
        @media (max-width: 768px) {
          .desktop-nav { display: none; }
          .mobile-toggle { display: block; }
          .mobile-nav { display: block; }
        }
      `}</style>
    </header>
  );
}
