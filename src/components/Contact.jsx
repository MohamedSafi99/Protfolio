import React, { useState } from 'react';
import emailjs from '@emailjs/browser';
import './Contact.css';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    inquiryType: '',
    company: '',
    subject: '',
    message: ''
  });
  const [showSuccess, setShowSuccess] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  // Replace these with your actual EmailJS IDs
  const SERVICE_ID = 'service_8yfj8tn';
  const TEMPLATE_ID = 'template_9jb6vm5';
  const USER_ID = '8lmobTeKpnAP2-ogL';

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    emailjs.sendForm(SERVICE_ID, TEMPLATE_ID, e.target, USER_ID)
      .then((result) => {
        console.log('Email successfully sent!', result.text);
        setShowSuccess(true);
        setFormData({
          name: '',
          email: '',
          inquiryType: '',
          company: '',
          subject: '',
          message: ''
        });
        setTimeout(() => setShowSuccess(false), 5000);
      })
      .catch((error) => {
        console.error('Failed to send email:', error);
        setError('Failed to send message. Please try again later.');
      })
      .finally(() => {
        setIsLoading(false);
      });
  };

  return (
    <section id="contact" className="animate-on-scroll">
      <h2 className="section-title">Get In Touch</h2>
      <div className="contact-container">
        <div className="contact-info">
          <h4>Let's Connect</h4>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '30px' }}>
            Ready to turn your data challenges into opportunities? Whether you need a data engineer, 
            software developer, or someone to optimize your business processes, I'm here to help.
          </p>
          
          <div className="contact-item">
            <span style={{ fontSize: '1.5rem' }}>📍</span>
            <div>
              <strong>Location</strong><br />
              <span style={{ color: 'var(--text-secondary)' }}>Pyramids Gardens, Giza, Egypt</span>
            </div>
          </div>
          
          <div className="contact-item">
            <span style={{ fontSize: '1.5rem' }}>📞</span>
            <div>
              <strong>Phone</strong><br />
              <span style={{ color: 'var(--text-secondary)' }}>+20 115 635 3309</span>
            </div>
          </div>
          
          <div className="contact-item">
            <span style={{ fontSize: '1.5rem' }}>✉️</span>
            <div>
              <strong>Email</strong><br />
              <span style={{ color: 'var(--text-secondary)' }}>mohamed.safi3099@gmail.com</span>
            </div>
          </div>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          {showSuccess && (
            <div className="success-message">
              ✅ Thank you! Your message has been sent successfully. I'll get back to you soon!
            </div>
          )}
          
          {error && (
            <div className="error-message">
              ❌ {error}
            </div>
          )}

          <div className="form-group">
            <label htmlFor="name">Your Name *</label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="email">Email Address *</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="inquiryType">Inquiry Type *</label>
            <select
              id="inquiryType"
              name="inquiryType"
              value={formData.inquiryType}
              onChange={handleChange}
              required
            >
              <option value="">Select inquiry type...</option>
              <option value="job_opportunity">Job Opportunity</option>
              <option value="freelance_project">Freelance Project</option>
              <option value="collaboration">Collaboration</option>
              <option value="consultation">Consultation</option>
              <option value="general">General Inquiry</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="company">Company/Organization</label>
            <input
              type="text"
              id="company"
              name="company"
              value={formData.company}
              onChange={handleChange}
              placeholder="Optional"
            />
          </div>

          <div className="form-group">
            <label htmlFor="subject">Subject *</label>
            <input
              type="text"
              id="subject"
              name="subject"
              value={formData.subject}
              onChange={handleChange}
              required
              placeholder="Brief description of your inquiry"
            />
          </div>

          <div className="form-group">
            <label htmlFor="message">Message *</label>
            <textarea
              id="message"
              name="message"
              value={formData.message}
              onChange={handleChange}
              required
              placeholder="Tell me more about your project, job opportunity, or how I can help you..."
            ></textarea>
          </div>

          <button 
            type="submit" 
            className="btn btn-primary" 
            style={{ width: '100%' }}
            disabled={isLoading}
          >
            {isLoading ? 'Sending...' : 'Send Message ✉️'}
          </button>
        </form>
      </div>
    </section>
  );
};

export default Contact;