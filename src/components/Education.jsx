import React from 'react';
import { GraduationCap, Award } from 'lucide-react';

export default function Education() {
  const educationList = [
    {
      degree: "B.Tech – Artificial Intelligence & Machine Learning",
      school: "Kamala Institute of Technology & Science, Huzurabad",
      year: "Expected Graduation: 2027",
      score: "CGPA: 7.64"
    },
    {
      degree: "Intermediate",
      school: "SR Junior College",
      year: "Completed",
      score: "CGPA: 9.2"
    }
  ];

  const certifications = [
    "Android developer Virtual Internship — EduSkills / AICTE (Oct–Dec 2024)",
    "AWS Academy Graduate-Generative AI Foundations",
    "AI for beginners by Intel",
    "Gen AI (NASSCOM) certification under a national Skill Development Program",
    "Fundamentals of Cybersecurity (EDU-102) certification from Zscaler Academy"
  ];

  return (
    <section id="education" className="education-section">
      <div className="container">
        <div className="section-head text-center fade-in">
          <h2 className="heading-lg">Education & <span className="text-gradient">Achievements</span></h2>
        </div>

        <div className="edu-grid">
          {/* Education Timeline */}
          <div className="glass-card fade-in delay-1">
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2rem' }}>
              <GraduationCap className="text-gradient" size={32} />
              <h3 className="heading-md" style={{ marginBottom: 0 }}>Education</h3>
            </div>
            
            <div className="timeline">
              {educationList.map((edu, i) => (
                <div key={i} className="timeline-item">
                  <div className="timeline-dot"></div>
                  <div className="timeline-content">
                    <h4 style={{ fontSize: '1.2rem', marginBottom: '0.25rem' }}>{edu.degree}</h4>
                    <p className="text-secondary" style={{ marginBottom: '0.5rem' }}>{edu.school}</p>
                    <div style={{ display: 'flex', gap: '1rem', fontSize: '0.9rem', color: 'var(--accent-2)' }}>
                      <span>{edu.year}</span>
                      <span>{edu.score}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Certifications */}
          <div className="glass-card fade-in delay-2">
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2rem' }}>
              <Award className="text-gradient" size={32} />
              <h3 className="heading-md" style={{ marginBottom: 0 }}>Certifications</h3>
            </div>
            
            <ul className="cert-list">
              {certifications.map((cert, i) => (
                <li key={i}>
                  <div className="cert-bullet"></div>
                  <span>{cert}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <style>{`
        .edu-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 2rem;
        }
        @media (min-width: 992px) {
          .edu-grid { grid-template-columns: 1fr 1fr; }
        }
        .timeline {
          position: relative;
          padding-left: 1.5rem;
        }
        .timeline::before {
          content: '';
          position: absolute;
          left: 0; top: 0; bottom: 0; width: 2px;
          background: var(--glass-border);
        }
        .timeline-item {
          position: relative;
          margin-bottom: 2rem;
        }
        .timeline-item:last-child { margin-bottom: 0; }
        .timeline-dot {
          position: absolute;
          left: -1.9rem;
          top: 0.25rem;
          width: 14px;
          height: 14px;
          border-radius: 50%;
          background: var(--accent-1);
          border: 3px solid var(--bg-color);
        }
        .cert-list {
          display: flex;
          flex-direction: column;
          gap: 1.25rem;
        }
        .cert-list li {
          display: flex;
          align-items: flex-start;
          gap: 1rem;
          color: var(--text-primary);
          line-height: 1.5;
        }
        .cert-bullet {
          margin-top: 0.35rem;
          min-width: 8px;
          min-height: 8px;
          border-radius: 50%;
          background: var(--accent-gradient);
        }
      `}</style>
    </section>
  );
}
