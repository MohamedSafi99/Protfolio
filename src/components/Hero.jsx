import React, { useEffect } from 'react';
import './Hero.css';

const Hero = () => {
  useEffect(() => {
    const subtitle = document.querySelector('.hero-subtitle');
    const text = subtitle.textContent;
    subtitle.textContent = '';
    
    let i = 0;
    const typeWriter = () => {
      if (i < text.length) {
        subtitle.textContent += text.charAt(i);
        i++;
        setTimeout(typeWriter, 50);
      }
    };
    
    setTimeout(typeWriter, 1000);
  }, []);

  return (
    <section id="home" className="hero">
      <div className="hero-content">
        <h1>Mohamed Safi</h1>
        <p className="hero-subtitle">Data Engineer & Software Developer</p>
        <p className="hero-subtitle">Turning Data into Insights, Code into Solutions</p>
        <div className="cta-buttons">
          <a href="#contact" className="btn btn-primary">Get In Touch</a>
          <button 
            className="btn btn-secondary download-btn" 
            id="downloadResume"
            onClick={() => {
              // Your download logic here
              const link = document.createElement('a');
              link.href = '/media/resume/Mohamed_Safi_Resume.pdf';
              link.download = 'Mohamed_Safi_Resume.pdf';
              document.body.appendChild(link);
              link.click();
              document.body.removeChild(link);
            }}
          >
            📄 Download Resume
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;