import React from 'react';
import { Mail, MapPin, Linkedin, Phone } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="contact-section" style={{ paddingBottom: '2rem' }}>
      <div className="container">
        <div className="glass-card text-center fade-in" style={{ padding: '4rem 2rem', position: 'relative', overflow: 'hidden' }}>
          
          {/* Subtle gradient background for this card */}
          <div style={{
            position: 'absolute', top: '-50%', left: '-50%', width: '200%', height: '200%',
            background: 'radial-gradient(circle at center, rgba(16, 185, 129, 0.1) 0%, transparent 60%)',
            zIndex: 0, pointerEvents: 'none'
          }}></div>

          <div style={{ position: 'relative', zIndex: 1 }}>
            <h2 className="heading-lg">Let's <span className="text-gradient">Connect</span></h2>
            <p className="text-body mx-auto" style={{ marginBottom: '3rem' }}>
              I'm always open to discussing new projects, creative ideas, or opportunities to be part of your visions.
            </p>

            <div className="contact-info">
              <a href="mailto:akshithamandala123@gmail.com" className="contact-item">
                <div className="contact-icon"><Mail className="text-gradient" size={24} /></div>
                <span>akshithamandala123@gmail.com</span>
              </a>
              
              <a href="tel:+919392882744" className="contact-item">
                <div className="contact-icon"><Phone className="text-gradient" size={24} /></div>
                <span>+91 9392882744</span>
              </a>
              
              <div className="contact-item">
                <div className="contact-icon"><MapPin className="text-gradient" size={24} /></div>
                <span>Karimnagar, Telangana, India</span>
              </div>
              
              <a href="https://bit.ly/4sj1DsB" target="_blank" rel="noreferrer" className="contact-item">
                <div className="contact-icon"><Linkedin className="text-gradient" size={24} /></div>
                <span>LinkedIn Profile</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .contact-info {
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          gap: 2rem;
        }
        .contact-item {
          display: flex;
          align-items: center;
          gap: 1rem;
          padding: 1rem 1.5rem;
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid var(--glass-border);
          border-radius: 12px;
          transition: all 0.3s ease;
        }
        a.contact-item:hover {
          background: rgba(16, 185, 129, 0.1);
          border-color: rgba(16, 185, 129, 0.3);
          transform: translateY(-3px);
        }
        .contact-icon {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 40px;
          height: 40px;
          border-radius: 50%;
          background: rgba(255,255,255,0.05);
        }
      `}</style>
    </section>
  );
}
