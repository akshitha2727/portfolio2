import React from 'react';

export default function Skills() {
  const categories = [
    {
      title: "Programming",
      skills: ["Python", "Java", "JavaScript"]
    },
    {
      title: "AI / ML",
      skills: ["OpenAI APIs", "Generative AI", "Machine Learning Concepts"]
    },
    {
      title: "Web Technologies",
      skills: ["React.js", "Next.js", "HTML", "CSS", "Node.js"]
    },
    {
      title: "Tools & Databases",
      skills: ["MongoDB", "MySQL", "Git", "Docker", "GitHub", "VS Code"]
    }
  ];

  return (
    <section id="skills" className="skills-section">
      <div className="container">
        <div className="section-head text-center fade-in">
          <h2 className="heading-lg">Technical <span className="text-gradient">Skills</span></h2>
        </div>

        <div className="skills-grid fade-in delay-2">
          {categories.map((category, i) => (
            <div key={i} className="glass-card skill-card slide-in-left" style={{ animationDelay: `${0.2 + i * 0.1}s` }}>
              <h3 className="heading-md" style={{ color: 'var(--accent-1)', marginBottom: '1.5rem' }}>{category.title}</h3>
              <div className="skill-tags">
                {category.skills.map((skill, j) => (
                  <span key={j} className="skill-tag">{skill}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .skills-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 2rem;
        }
        .skill-tags {
          display: flex;
          flex-wrap: wrap;
          gap: 0.75rem;
        }
        .skill-tag {
          padding: 0.5rem 1rem;
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 8px;
          font-size: 0.9rem;
          color: var(--text-primary);
          transition: all 0.3s ease;
        }
        .skill-card:hover .skill-tag {
          background: rgba(16, 185, 129, 0.1);
          border-color: rgba(16, 185, 129, 0.3);
        }
      `}</style>
    </section>
  );
}
