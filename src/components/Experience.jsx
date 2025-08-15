import React from 'react';
import './Experience.css';

const Experience = () => {
  const experiences = [
    {
      date: "Sep 2024 - Present",
      title: " Data Analyst | Operations Coordinator",
      company: "Metro by T-Mobile (USA)",
      points: [
        "Eliminated 15+ weekly manual hours with Python automation tools",
        "Reduced excess stock by 25% via Power BI dashboard with custom DAX measures",
        "Resolved 50+ data discrepancies in POS systems",
        "Managing the SOS (Standard Operation system) for the 12 stores"
      ]
    },
    {
      date: "Jul 2024 - Sep 2024",
      title: "Microsoft Dynamics AX Administrator",
      company: "Concord For Engineering & Contracting",
      points: [
        "Designed and implemented a dynamic data visibility control system in Dynamics AX 2012 using X++",
        "Developed a one-click attachment URL solution by adding a custom button to purchase orders via AOT (Application Object Tree),reducing manual workflow steps by 90% and accelerating document retrieval",
        " Automated monthly financial consolidation reports by integrating Power BI with Dynamics AX data, reducing report generation time from 8 hours to 30 minutes."
      ]
    },
    {
      date: "Jul 2024 - Sep 2024",
      title: "Data Engineering Instructor",
      company: "Digital Egypt Pioneers Initiative (DEPI)",
      points: [
        "Delivered hands-on workshops on ETL pipelines (Airflow), data warehousing (SSAS), and Big Data (Hadoop) for 15 students",
        " Mentored 3 capstone projects, including a real-time Kafka-based data streaming solution for IoT devices",
        " Designed labs for deploying data solutions on Azure Cloud"
      ]
    },
    {
      date: "May 2024 - Jun 2024",
      title: "Data Analyst Intern",
      company: "Mentorness",
      points: [
        "Applied Python skills in real-world data Analysis projects",
        "Implemented data pipelines using Apache Airflow and Kafka",
        "Gained experience in SQL for data manipulation in relational databases"
      ]
    }
  ];

  return (
    <section id="experience" className="animate-on-scroll">
      <h2 className="section-title">Experience</h2>
      <div className="timeline">
        {experiences.map((exp, index) => (
          <div className={`timeline-item ${index % 2 === 0 ? '' : 'odd'}`} key={index}>
            <div className="timeline-content">
              <span className="timeline-date">{exp.date}</span>
              <h4>{exp.title}</h4>
              {exp.company && <h5>{exp.company}</h5>}
              {exp.points.map((point, i) => (
                <p key={i}>• {point}</p>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Experience;