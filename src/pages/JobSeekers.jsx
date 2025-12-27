import { useState, useEffect } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import './JobSeekers.css';

const SKILLS_POOL = ["JavaScript", "React", "Cybersecurity", "Linux", "Python", "Node.js", "TypeScript", "AWS", "Docker", "SQL", "Git", "MongoDB"];

function JobSeekers() {
  const [jobSeekers, setJobSeekers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchJobSeekers();
  }, []);

  const fetchJobSeekers = async () => {
    try {
      setLoading(true);
      const response = await fetch('https://jsonplaceholder.typicode.com/users');
      if (!response.ok) {
        throw new Error('Failed to fetch job seekers');
      }
      const users = await response.json();
      

      const usersWithSkills = users.map(user => ({
        ...user,
        skills: getRandomSkills()
      }));
      
      setJobSeekers(usersWithSkills);
      setError(null);
    } catch (err) {
      setError(err.message);
      console.error('Error fetching job seekers:', err);
    } finally {
      setLoading(false);
    }
  };

  const getRandomSkills = () => {
    const numSkills = Math.floor(Math.random() * 4) + 2; 
    const shuffled = [...SKILLS_POOL].sort(() => 0.5 - Math.random());
    return shuffled.slice(0, numSkills);
  };

  if (loading) {
    return (
      <div className="job-seekers-container">
        <Header />
        <div className="loading">Loading job seekers...</div>
        <Footer />
      </div>
    );
  }

  if (error) {
    return (
      <div className="job-seekers-container">
        <Header />
        <div className="error">Error: {error}</div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="job-seekers-container">
      <Header />
      <div className="page-content">
        <div className="header-section">
          <h1 className="page-title">Job Seekers</h1>
          <p className="page-subtitle">Discover talented professionals ready to join your team</p>
        </div>

        <div className="job-seekers-grid">
          {jobSeekers.map((seeker) => (
            <div key={seeker.id} className="job-seeker-card">
              <div className="card-header">
                <h2 className="seeker-name">{seeker.name}</h2>
                <p className="seeker-username">@{seeker.username}</p>
              </div>
              
              <div className="card-body">
                <div className="info-row">
                  <span className="info-label">Email:</span>
                  <span className="info-value">{seeker.email}</span>
                </div>
                
                <div className="info-row">
                  <span className="info-label">Location:</span>
                  <span className="info-value">{seeker.address.city}</span>
                </div>
                
                <div className="skills-section">
                  <span className="info-label">Skills:</span>
                  <div className="skills-list">
                    {seeker.skills.map((skill, index) => (
                      <span key={index} className="skill-tag">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <Footer />
    </div>
  );
}

export default JobSeekers;

