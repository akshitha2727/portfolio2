import React from 'react';
import { Target, Lightbulb, Code2, Cpu } from 'lucide-react';

export default function About() {
  const cards = [
    { icon: <Cpu className="text-gradient" size={32} />, title: "AI/ML Focus", desc: "Passionate about Machine Learning models, Gen AI, and deep learning architectures." },
    { icon: <Code2 className="text-gradient" size={32} />, title: "Development", desc: "Building scalable applications with React, Node.js, and modern tech stacks." },
    { icon: <Lightbulb className="text-gradient" size={32} />, title: "Problem Solving", desc: "Eager to apply theoretical knowledge to solve real-world industry challenges." }
  ];

  return (
    <section id="about" className="about-section">
      <div className="container">
        <div className="section-head text-center fade-in">
          <h2 className="heading-lg">About <span className="text-gradient">Me</span></h2>
          <p className="text-body mx-auto" style={{margin: '0 auto 3rem'}}>
            I am a B.Tech Artificial Intelligence & Machine Learning student at Kamala Institute of Technology & Science, expected to graduate in 2027. I have a strong foundation in modern web development and AI technologies, continuously learning to build intelligent solutions.
          </p>
        </div>

        <div className="about-cards fade-in delay-2">
          {cards.map((card, i) => (
            <div key={i} className="glass-card text-center scale-in" style={{ animationDelay: `${0.3 + i * 0.1}s` }}>
          <div className="icon-wrapper pulse">{card.icon}</div>
              <h3 className="heading-md" style={{marginTop: '1rem'}}>{card.title}</h3>
              <p className="text-secondary">{card.desc}</p>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .section-head { margin-bottom: 4rem; }
        .about-cards {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 2rem;
        }
        .icon-wrapper {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 70px;
          height: 70px;
          border-radius: 20px;
          background: rgba(16, 185, 129, 0.1);
          border: 1px solid rgba(16, 185, 129, 0.2);
        }
        .text-secondary { color: var(--text-secondary); font-size: 0.95rem; }
      `}</style>
    </section>
  );
}
