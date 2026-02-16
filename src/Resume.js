import React from 'react';
import './Resume.css';

function Resume() {
  const education = [
    {
      degree: "Bachelor of Science in Data Science",
      school: "New Jersey Institute of Technology",
      year: "2023-2027",
      gpa: "3.3/4.0"
    },
    {
      degree: "High School Diploma",
      school: "Bayonne High School",
      year: "2019-2023",
      gpa: "4.0/4.0"
    }
  ];

  const experience = [
    {
      title: "Business and Client Services Summer Intern",
      company: "Royal Bank of Canada Capital Markets",
      period: "Summer 2025",
      responsibilities: [
        "Supported the Alternative Assets Group in transitioning to a new internal booking process, streamlining the recording of client transaction-related fees.",
        "Updated and modernized the team's procedure manual to reflect the new booking process, enhancing clarity and efficienct for future use.",
        "Assisted with transaction entry, ensuring data consistency and readiness for system migration. Conducted portfolio data reviews by analyzing share balance information from reports and updating tracking spreadsheets to support data-driven decision-making.",
        "Improved operational efficiency by reducing employees’ booking time by approximately 30%, allowing staff to focus on higher-priority tasks."
      ]
    },
    {
      title: "Pizza Delivery Driver",
      company: "Mike's Pizzeria Bayonne, NJ",
      period: "Summer 2024",
      responsibilities: [
        "Maintained a high level of customer service by ensuring timely and accurate deliveries.",
        "Developed strong time management skills by handling multiple orders under tight deadlines. Demonstrated problem-solving abilities by navigating traffic, resolving customer concerns, and adapting to last-minute changes.",
        "Processed cash and digital payments to maintain accurate transactions."
      ]
    }
  ];

  const skills = {
    "Programming Languages": ["JavaScript", "Python", "Java", "C++", "HTML5", "CSS3"],
    "Frameworks & Libraries": ["React", "Node.js", "Express", "Bootstrap", "jQuery"],
    "Tools & Technologies": ["Git", "VS Code"]
  };

  return (
    <section id="resume" className="resume-section">
      <div className="resume-container">
        <h2 className="resume-title">Resume</h2>
        
        <div className="resume-content">
          {/* Education Section */}
          <div className="resume-block">
            <h3 className="section-title">Education</h3>
            <div className="timeline">
              {education.map((edu, index) => (
                <div key={index} className="timeline-item">
                  <div className="timeline-marker"></div>
                  <div className="timeline-content">
                    <h4 className="item-title">{edu.degree}</h4>
                    <p className="item-subtitle">{edu.school}</p>
                    <div className="item-details">
                      <span className="item-period">{edu.year}</span>
                      <span className="item-gpa">GPA: {edu.gpa}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Experience Section */}
          <div className="resume-block">
            <h3 className="section-title">Experience</h3>
            <div className="timeline">
              {experience.map((exp, index) => (
                <div key={index} className="timeline-item">
                  <div className="timeline-marker"></div>
                  <div className="timeline-content">
                    <h4 className="item-title">{exp.title}</h4>
                    <p className="item-subtitle">{exp.company} ({exp.period})</p>
                    <ul className="responsibilities">
                      {exp.responsibilities.map((resp, respIndex) => (
                        <li key={respIndex}>{resp}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Skills Section */}
          <div className="resume-block">
            <h3 className="section-title">Skills</h3>
            <div className="skills-categories">
              {Object.entries(skills).map(([category, skillList], index) => (
                <div key={index} className="skill-category">
                  <h4 className="category-title">{category}</h4>
                  <div className="skill-list">
                    {skillList.map((skill, skillIndex) => (
                      <span key={skillIndex} className="skill-item">{skill}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Resume;