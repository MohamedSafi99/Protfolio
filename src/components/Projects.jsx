import React from 'react';
import './Projects.css';
// Import all project images
import movieRecommenderImg from '../media/images/movie-recommender.jpg';
import calorieCalculatorImg from '../media/images/calorie-calculator.jpg';
import urlShortenerImg from '../media/images/url-shortener.jpg';
import playstoreDashboardImg from '../media/images/playstore-dashboard.jpg';
import spotifyAnalysisImg from '../media/images/spotify-analysis.jpg';
import eegSystemImg from '../media/images/eeg-system.jpg';

const Projects = () => {
  const projects = [
    {
      image: movieRecommenderImg,
      title: "Mood-Based Movie Recommender",
      description: "Full-stack web app that recommends movies based on how you're feeling!",
      tags: ["Django REST Framework (backend)", "React with modern UI/UX", "Axios, Skeleton loading, framer-motion", "CORS setup for mobile access", "Deployed/tested over LAN on mobile"]
    },
    {
      image: calorieCalculatorImg,
      title: "Full-stack web app Calorie Calculator",
      description: "Calculates your BMR and TDEE based on age, weight, height, gender, and activity level & Gives daily calorie goals to maintain, gain, or lose weight",
      tags: ["Django", "Django REST Framework", "React.js", "Axios", "Framer Motion"]
    },
    {
      image: urlShortenerImg,
      title: "Full-stack web app URL Shortener",
      description: "Transforms long links into compact, shareable URLs, Instant URL shortening via REST API, Real-time validation for invalid URLs",
      tags: ["Django", "Django REST Framework", "React.js", "Axios", "Framer Motion"]
    },
    {
      image: playstoreDashboardImg,
      title: "Google Playstore Dashboard",
      description: "Interactive dashboard analyzing Google Playstore app data with insights and trends.",
      tags: ["Python", "Pandas", "Matplotlib", "Seaborn", "Power BI", "DAX", "Data Analytics"]
    },
    {
      image: spotifyAnalysisImg,
      title: "Spotify Data Analysis",
      description: "Unveiling fascinating insights into a million tracks spanning 2000-2023, The dataset showcases 82 genres, 61,582 unique artists, and 1,034,953 tracks.",
      tags: ["Python", "Pandas", "Matplotlib", "Seaborn", "Power BI", "DAX", "Data Analytics"]
    },
    {
      image: eegSystemImg,
      title: "EEG-Based Person Identification System (Brain Print)",
      description: "Person identification using EEG classification! Leveraging electroencephalography (EEG), Developed a secure and accurate method to authenticate individuals based on their unique brainwave patterns.",
      tags: ["Python", "scikit-learn", "PyQt5", "Pandas", "Pydub", "Numpy", "Excel"]
    }
  ];

  return (
    <section id="projects" className="animate-on-scroll">
      <h2 className="section-title">Featured Projects</h2>
      <div className="projects-grid">
        {projects.map((project, index) => (
          <div className="project-card" key={index}>
            <div className="project-image">
              <img 
                src={project.image} 
                alt={`${project.title} screenshot`}
                loading="lazy"
              />
            </div>
            <div className="project-content">
              <h4>{project.title}</h4>
              <p>{project.description}</p>
              <div className="project-tech">
                {project.tags.map((tag, i) => (
                  <span className="tech-tag" key={i}>{tag}</span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;