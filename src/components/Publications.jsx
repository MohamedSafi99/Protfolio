import React from 'react';
import './Publications.css';

const Publications = () => {
  const publications = [
    {
      title: "Grokking Algorithms Book Summary",
      type: "Video Publication",
      date: "2023",
      link: "https://www.youtube.com/playlist?list=PLJ8SUzFMGffxpKYeyU9IIYcCxAJJrC_Tt",
      description: "Comprehensive Arabic summary of key concepts from the popular algorithms book"
    }
  ];

  return (
    <section id="publications" className="animate-on-scroll">
      <h2 className="section-title">Publications</h2>
      <div className="publications-container">
        {publications.map((pub, index) => (
          <div key={index} className="publication-card">
            <div className="publication-header">
              <h3>{pub.title}</h3>
              <div className="publication-meta">
                <span className="publication-type">{pub.type}</span>
                <span className="publication-date">{pub.date}</span>
              </div>
            </div>
            <p className="publication-description">{pub.description}</p>
            <a 
              href={pub.link} 
              target="_blank" 
              rel="noopener noreferrer"
              className="publication-link"
            >
              Watch on YouTube ↗
            </a>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Publications;