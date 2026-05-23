import React from 'react';

const Skills = () => {
  const languages = [
    'Python', 'JavaScript', 'TypeScript', 'Java', 'PHP',
    'Dart', 'Kotlin',  'SQL', 
  ];

  const skillCategories = [
    {
      title: 'Frontend',
      tags: ['React', 'Next.js', 'Vue.js', 'Flutter', 'React Native', 'Tailwind CSS', 'HTML/CSS']
    },
    {
      title: 'Backend & Infra',
      tags: ['Node.js', 'Django', 'FastAPI', 'Laravel', 'MySQL', 'PostgreSQL', 'MongoDB',  'AWS']
    },
    {
      title: 'AI / ML',
      tags: ['TensorFlow', 'PyTorch', 'Scikit-learn', 'NLP', 'Computer Vision', 'LLM Fine-tuning', 'Langchain', 'Hugging Face']
    }
  ];

  return (
    <section id="skills">
      <div className="skills-header reveal">
        <div>
          <div className="section-label">Expertise</div>
          <h2 className="section-title">Languages &amp; <em>Skills</em></h2>
        </div>
      </div>

      <div className="lang-grid reveal" style={{ transitionDelay: '0.1s' }}>
        {languages.map((lang, index) => (
          <div key={index} className="lang-item">
            <div className="lang-icon">{String(index + 1).padStart(2, '0')}</div>
            <div className="lang-name">{lang}</div>
          </div>
        ))}
      </div>

      <div className="skills-categories reveal" style={{ transitionDelay: '0.2s' }}>
        {skillCategories.map((cat, idx) => (
          <div key={idx} className="skill-cat">
            <div className="skill-cat-title">{cat.title}</div>
            <div className="skill-tags">
              {cat.tags.map((tag, i) => (
                <span key={i} className="skill-tag">{tag}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;