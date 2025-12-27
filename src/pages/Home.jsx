import { useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import './Home.css';

function Home() {
  const navigate = useNavigate();

  return (
    <div className="home-container">
      <Header />
      <div className="hero-section">
        <div className="hero-content">
          <h1 className="hero-headline">Find Your Next Career Opportunity</h1>
          <p className="hero-description">
            Connecting qualified job seekers with top employers. Discover talented professionals 
            ready to make an impact in your organization.
          </p>
          <button 
            className="cta-button"
            onClick={() => navigate('/job-seekers')}
          >
            View Job Seekers
          </button>
        </div>
      </div>
      <Footer />
    </div>
  );
}

export default Home;

