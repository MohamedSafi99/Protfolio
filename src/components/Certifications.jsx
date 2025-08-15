import React from 'react';
import './Certifications.css';

const Certifications = () => {
  const certifications = [
    {
      title: "Microsoft Dynamics 365 Finance (MB-310T00-A)",
      issuer: "Microsoft",
      date: "2024",
      points: [
        "Understanding core financial processes like accounts payable/receivable and collections",
        "Automating and managing budgets, forecasts, and fixed assets",
        "Configuring modules and implementing best practices in a virtual environment"
      ]
    },
    {
      title: "Data Engineering Professional Certificate",
      issuer: "IBM",
      date: "2023",
      points: [
        "Mastered ETL processes and data pipeline construction",
        "Developed skills in Apache Spark, Kafka, and cloud data engineering",
        "Completed hands-on projects with real-world datasets"
      ]
    },
    {
      title: "Data Analyst with Python",
      issuer: "DataCamp",
      date: "2022",
      points: [
        "Gained proficiency in Pandas, NumPy, and data visualization",
        "Completed 20+ coding exercises and 4 projects",
        "Learned statistical analysis and data cleaning techniques"
      ]
    }
  ];

  return (
    <section id="certifications" className="animate-on-scroll">
      <h2 className="section-title">Certifications</h2>
      <div className="certifications-container">
        {certifications.map((cert, index) => (
          <div key={index} className="certification-card">
            <div className="certification-header">
              <h3>{cert.title}</h3>
              <div className="certification-meta">
                <span className="certification-issuer">{cert.issuer}</span>
                <span className="certification-date">{cert.date}</span>
              </div>
            </div>
            <ul className="certification-points">
              {cert.points.map((point, i) => (
                <li key={i}>{point}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Certifications;