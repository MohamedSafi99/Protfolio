import React from 'react';
import './About.css';
import profileImage from '../media/images/profile.jpg'; // Update this path to your image location

const About = () => {
  return (
    <section id="about" className="animate-on-scroll">
      <h2 className="section-title">About Me</h2>
      <div className="about-grid">
        <div className="about-image-container">
          <img 
            src={profileImage} 
            alt="Mohamed Safi - Data Engineer & Software Engineer" 
            className="about-image"
            loading="lazy" // For better performance
          />
        </div>
        <div className="about-text">
          <h3>Passionate Data Engineer & Software Developer</h3>
          <p>Highly motivated Computer Science graduate from Cairo University with a passion for innovation and problem-solving. I specialize in data engineering, software development, and turning complex data into actionable insights.</p>
          <p>With experience in Python, Django, Microsoft Dynamics AX, and various data engineering tools, I've helped organizations optimize their data pipelines, reduce manual processes, and make data-driven decisions.</p>
          <div className="skills-grid">
            <div className="skill-card">
              <h4>🔧 Technical Skills</h4>
              <p>Python, SQL, Django, Flask, REST APIs, Git, Airflow, Power BI, X++, Dynamics AX</p>
            </div>
            <div className="skill-card">
              <h4>📊 Data Engineering</h4>
              <p>ETL Pipelines, Data Warehousing, Big Data, Apache Kafka, SSAS, Azure Cloud</p>
            </div>
            <div className="skill-card">
              <h4>🌐 Languages</h4>
              <p>Arabic (Native), English (Fluent)</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;