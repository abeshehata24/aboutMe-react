import { Component } from 'react';
import './About.css';

class About extends Component {
  render() {
    const skills = ["Python", "SQL", "Excel", "Google Sheets", "Tableau", "Power BI", "Java", "Linear Algebra", "Data Visualization",
      "Communication", "Teamwork", "C++", "Jupyter Notebooks", "Machine Learning", "Scikit-learn"];


    return (

      <div className="about-section">

        <div className="about-heading">
          <h1>About Me</h1>
        </div>

        <div className="about-content">

          <div className="image-section">
            <div className="photo">
              Your Photo
            </div>
          </div>

          <div className="text-section">
            <p>
              Hello everyone my name is Abraam Shehata and I am a data enthusiast. I enjoy working projects that involve: machine learning,
              data analysis, visualization, and data engineering. I have done two certificates in data analysis.
              <p>
                First Certificate: Udemy
              </p>

              <p>
                Comprehensive Data Analysis Tools Training | SQL, Excel, Tableau, Power BI, and real projects and case studies.
              </p>

              <p>
                Second Certificate: Google
              </p>
              Google Data Analytics Professional Certificate | SQL, Excel, Tableau, R & RStudio, and Kaggle.
            </p>
          </div>

        </div>

        <div className="skills-section">
          <h2>Skills & Technologies</h2>
          <div className="skill-list">
             {skills.map((skill, skillIndex) => (
                      <span key={skillIndex} className="skill-item">{skill}</span>
                    ))}
          </div>
        </div>

      </div>
    );
  }
}

export default About;

