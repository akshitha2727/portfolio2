import React from 'react';
import { ExternalLink, Github } from 'lucide-react';

export default function Projects() {
  const projects = [
    {
      title: "STITCH & STYLE – Fabricville",
      category: "Academic Project • Web App",
      desc: "Developed a web-based platform that connects fashion designers with manufacturers to enable efficient collaboration, design sharing, and production coordination in a user-friendly digital environment.",
      tags: ["React", "Node.js", "MongoDB", "UI/UX"],
      link: "https://meghanaa-23.github.io/Fabricvilla/"
    },
    {
      title: "EAMCET Cutoff Predictor",
      category: "Web Application",
      desc: "Developed a web application that displays previous year EAMCET cutoff ranks based on user-entered marks. Built a user-friendly interface to help students analyze trends and estimate admission possibilities.",
      tags: ["JavaScript", "HTML/CSS", "Data Analytics"],
      link: "https://eamcetrankchecker.vercel.app/"
    }
  ];

  return (
    <section id="projects" className="projects-section" style={{ background: 'rgba(255,255,255,0.02)', padding: '6rem 0' }}>
      <div className="container">
        <div className="section-head text-center fade-in">
          <h2 className="heading-lg">Featured <span className="text-gradient">Projects</span></h2>
        </div>

        <div className="projects-grid fade-in delay-2">
          {projects.map((project, i) => (
            <div key={i} className="glass-card project-card slide-in-right" style={{ animationDelay: `${0.2 + i * 0.15}s` }}>
              <div className="project-content">
                <span className="badge" style={{ marginBottom: '1rem' }}>{project.category}</span>
                <h3 className="heading-md">{project.title}</h3>
                <p className="text-secondary" style={{ marginBottom: '1.5rem', lineHeight: '1.7' }}>
                  {project.desc}
                </p>
                
                <div className="project-tags">
                  {project.tags.map((tag, j) => (
                    <span key={j} className="text-secondary" style={{ fontSize: '0.85rem', fontWeight: '500' }}>#{tag}</span>
                  ))}
                </div>
                
                {project.link && (
                  <a href={project.link} target="_blank" rel="noreferrer" className="btn btn-outline shake-on-hover" style={{ marginTop: '1.5rem', display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
                    View Live <ExternalLink size={16} />
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .projects-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
          gap: 2rem;
          margin-top: 3rem;
        }
        .project-card {
          display: flex;
          flex-direction: column;
          height: 100%;
          position: relative;
          overflow: hidden;
        }
        .project-card::before {
          content: '';
          position: absolute;
          top: 0; left: 0; width: 100%; height: 4px;
          background: var(--accent-gradient);
          opacity: 0;
          transition: opacity 0.3s ease;
        }
        .project-card:hover::before {
          opacity: 1;
        }
        .project-tags {
          display: flex;
          flex-wrap: wrap;
          gap: 1rem;
          margin-top: auto;
          padding-top: 1.5rem;
          border-top: 1px solid var(--glass-border);
        }
      `}</style>
    </section>
  );
}
