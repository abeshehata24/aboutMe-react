import { Component } from 'react';
import './Portfolio.css';

class Portfolio extends Component {
  constructor(props) {
    super(props);
    this.state = {
      projects: [
        {
          project_image: "",
          title: "E-commerce Website",
          description: "A full-stack e-commerce platform built with React and Node.js",
          technologies: ["React", "Node.js", "MongoDB", "CSS3"],
        },
        {
          project_image: "",
          title: "Task Management App",
          description: "A collaborative task management application with real-time updates",
          technologies: ["React", "Socket.io", "Express", "PostgreSQL"],
        },
      ]
    };
  }

  render() {
    return (
      <div className="portfolio-section">

        <div className="portfolio-heading">
          <h1>My Portfolio</h1>
        </div>
        
        <div className="Portfolio-container">
          {
  
            //Use this section to list your projects dynamically from state using the map function
            this.state.projects.map((project, index) => (           
              <div key={index} className="projectCard">
                <div className="project-photo">
                   Project Photo
                </div>
                <h2>{project.title}</h2>
                <p>{project.description}</p>

                <div className="technologies-list">
                  {project.technologies.map((technologies, index) => (
                    <span key={index} className="technologies-Items">
                      {technologies}
                    </span>
                  ))}
                </div>
                <div className="Buttons">
                <button className="Demo-button">Live Demo</button>
                <button className="viewCode-button">View Code</button>
                </div>
                </div>
              
            ))
            
          }
        </div>
      </div>
    );
  }
}

export default Portfolio;