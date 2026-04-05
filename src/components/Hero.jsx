import React from 'react';
import { ArrowRight, Download, Linkedin, Eye, User } from 'lucide-react';

export default function Hero() {
  return (
    <section id="home" className="hero">
      <div className="container hero-container fade-in">
        <div className="hero-content text-center">
          {/* Profile Image */}
          <div className="profile-image-wrapper fade-in scale-in" style={{ marginBottom: '2rem' }}>
            <div className="profile-image glow">
              <img 
                src="/profile.jpeg" 
                alt="Akshitha Mandala" 
                onError={(e) => {
                  e.target.style.display = 'none';
                  const placeholder = document.createElement('div');
                  placeholder.style.cssText = 'width: 100%; height: 100%; border-radius: 50%; background: var(--accent-gradient); display: flex; align-items: center; justify-content: center;';
                  placeholder.innerHTML = '<svg width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>';
                  e.target.parentElement.appendChild(placeholder);
                }}
              />
            </div>
          </div>

          <div className="badge fade-in" style={{ marginBottom: '1.5rem' }}>👋 Welcome to my portfolio</div>
          <h1 className="heading-xl fade-in delay-1">
            Hi, I'm <br/><span style={{ color: 'var(--text-primary)' }}>Akshitha Mandala</span>
          </h1>
          <p className="text-body fade-in delay-2 mx-auto" style={{ margin: '0 auto 2.5rem', fontSize: '1.25rem' }}>
            Aspiring AI & Machine Learning Student eager to apply cutting-edge knowledge in developing intelligent solutions and gaining hands-on experience in the AI field.
          </p>
          
          <div className="action-btns fade-in delay-3">
            <a href="#contact" className="btn btn-primary">
              Let's Connect <ArrowRight size={18} />
            </a>
            <a href="https://bit.ly/4sj1DsB" target="_blank" rel="noreferrer" className="btn btn-outline">
              <Linkedin size={18} /> LinkedIn
            </a>
            <a href="/resume.pdf" target="_blank" rel="noreferrer" className="btn btn-outline">
              <Eye size={18} /> View Resume
            </a>
            <a href="/resume.pdf" download="Akshitha_Mandala_Resume.pdf" className="btn btn-outline">
              <Download size={18} /> Download CV
            </a>
          </div>
        </div>
      </div>

      <style>{`
        .hero {
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          padding-top: 5rem;
        }
        .hero-container {
          text-align: center;
          max-width: 800px;
        }
        .profile-image-wrapper {
          display: flex;
          justify-content: center;
          align-items: center;
        }
        .profile-image {
          position: relative;
          width: 180px;
          height: 180px;
          border-radius: 50%;
          overflow: hidden;
          border: 5px solid rgba(16, 185, 129, 0.4);
          box-shadow: 0 0 40px rgba(16, 185, 129, 0.4), 0 0 80px rgba(52, 211, 153, 0.2);
          transition: all 0.4s ease;
        }
        .profile-image:hover {
          transform: scale(1.08) rotate(5deg);
          box-shadow: 0 0 60px rgba(16, 185, 129, 0.6), 0 0 100px rgba(52, 211, 153, 0.3);
          border-color: rgba(16, 185, 129, 0.6);
        }
        .profile-image img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }
        .profile-image img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }
        .action-btns {
          display: flex;
          gap: 1rem;
          justify-content: center;
          align-items: center;
          flex-wrap: wrap;
        }
      `}</style>
    </section>
  );
}
