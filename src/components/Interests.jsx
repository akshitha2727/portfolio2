import React from 'react';
import { Globe, Brain, Palette, Shield, Cloud, Database, Smartphone, GitBranch } from 'lucide-react';

export default function Interests() {
  const interests = [
    {
      icon: <Globe size={28} />,
      title: "Website Development",
      desc: "Building responsive, accessible web apps with modern frameworks and cutting-edge tech"
    },
    {
      icon: <Brain size={28} />,
      title: "AI & Machine Learning",
      desc: "Experimenting with LLMs, neural networks, and building intelligent AI-powered applications"
    },
    {
      icon: <Palette size={28} />,
      title: "UI/UX Design",
      desc: "Crafting beautiful, intuitive interfaces with smooth animations and micro-interactions"
    },
    {
      icon: <Shield size={28} />,
      title: "Cybersecurity",
      desc: "Understanding security best practices and keeping systems secure from threats"
    },
    {
      icon: <Cloud size={28} />,
      title: "Cloud Architecture",
      desc: "Designing scalable cloud-native solutions with modern deployment strategies"
    },
    {
      icon: <Database size={28} />,
      title: "Data Engineering",
      desc: "Building robust data pipelines and working with databases for efficient data management"
    },
    {
      icon: <Smartphone size={28} />,
      title: "Responsive Design",
      desc: "Crafting mobile-first layouts that work flawlessly on every screen size"
    },
    {
      icon: <GitBranch size={28} />,
      title: "Open Source",
      desc: "Contributing to community projects, learning from the best, giving back to tech world"
    }
  ];

  return (
    <section id="interests" className="interests-section" style={{ background: 'rgba(255,255,255,0.02)', padding: '6rem 0' }}>
      <div className="container">
        <div className="section-head text-center fade-in">
          <h2 className="heading-lg">Interests & <span className="text-gradient">Passions</span></h2>
          <p className="text-body mx-auto" style={{ margin: '0 auto 3rem', maxWidth: '600px' }}>
            What I love building and exploring in the world of technology
          </p>
        </div>

        <div className="interests-grid fade-in delay-2">
          {interests.map((interest, i) => (
            <div key={i} className="glass-card interest-card scale-in" style={{ animationDelay: `${0.1 + i * 0.05}s` }}>
              <div className="interest-icon text-gradient rotate-on-hover">
                {interest.icon}
              </div>
              <h3 className="heading-sm" style={{ marginBottom: '0.75rem' }}>{interest.title}</h3>
              <p className="text-secondary" style={{ fontSize: '0.9rem', lineHeight: '1.6' }}>
                {interest.desc}
              </p>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .interests-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 1.5rem;
        }
        .interest-card {
          padding: 2rem;
          transition: all 0.3s ease;
          position: relative;
          overflow: hidden;
        }
        .interest-card::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 3px;
          background: var(--accent-gradient);
          opacity: 0;
          transition: opacity 0.3s ease;
        }
        .interest-card:hover {
          transform: translateY(-5px);
        }
        .interest-card:hover::before {
          opacity: 1;
        }
        .interest-icon {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 60px;
          height: 60px;
          border-radius: 16px;
          background: rgba(16, 185, 129, 0.1);
          border: 1px solid rgba(16, 185, 129, 0.2);
          margin-bottom: 1.25rem;
          transition: all 0.3s ease;
        }
        .interest-card:hover .interest-icon {
          background: rgba(16, 185, 129, 0.2);
          transform: scale(1.1);
        }
      `}</style>
    </section>
  );
}
