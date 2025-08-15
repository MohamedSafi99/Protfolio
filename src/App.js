import React, { useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Certifications from './components/Certifications';
import Publications from './components/Publications';
import './App.css';
import './styles/global.css';

// Import your CV file
import cvPdf from './media/resume/Mohamed_Safi_Resume.pdf';

const App = () => {
  useEffect(() => {
    // Smooth scrolling handler
    const handleSmoothScroll = (e) => {
      const anchor = e.target.closest('a[href^="#"]');
      if (!anchor) return;
      
      const href = anchor.getAttribute('href');
      
      if (href === '#') {
        e.preventDefault();
        return;
      }
      
      e.preventDefault();
      const targetElement = document.querySelector(href);
      if (targetElement) {
        targetElement.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
        
        if (window.history.pushState) {
          window.history.pushState(null, '', href);
        } else {
          window.location.hash = href;
        }
      }
    };

    // Download button handler
    const handleDownloadClick = (e) => {
      if (e.target.matches('#downloadResume')) {
        e.preventDefault();
        
        // Use the imported CV file
        const link = document.createElement('a');
        link.href = cvPdf;
        link.download = 'Mohamed_Safi_Resume.pdf';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        
        // Download animation
        const btn = e.target;
        const originalText = btn.innerHTML;
        btn.innerHTML = '⬇️ Downloading...';
        btn.style.pointerEvents = 'none';
        setTimeout(() => {
          btn.innerHTML = '✅ Downloaded!';
          setTimeout(() => {
            btn.innerHTML = originalText;
            btn.style.pointerEvents = 'auto';
          }, 1500);
        }, 1000);
      }
    };

    // Add event listeners
    document.addEventListener('click', handleSmoothScroll);
    document.addEventListener('click', handleDownloadClick);

    // Intersection Observer for animations
    const observerOptions = { threshold: 0.1, rootMargin: '0px 0px -50px 0px' };
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animated');
        }
      });
    }, observerOptions);

    const animateElements = document.querySelectorAll('.animate-on-scroll');
    animateElements.forEach(el => {
      observer.observe(el);
    });

    // Cleanup function
    return () => {
      document.removeEventListener('click', handleSmoothScroll);
      document.removeEventListener('click', handleDownloadClick);
      
      animateElements.forEach(el => {
        observer.unobserve(el);
      });
      observer.disconnect();
    };
  }, []);

  return (
    <div className="App">
      <div className="bg-animation"></div>
      <div className="floating-element">💻</div>
      <div className="floating-element">📊</div>
      <div className="floating-element">⚡</div>
      
      <Navbar />
      <Hero />
      <About />
      <Experience />
      <Certifications />
      <Projects />
      <Publications />
      <Contact />
      <Footer />
    </div>
  );
};

export default App;