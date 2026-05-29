// src/components/Home.jsx
{/*import React from 'react';

const Home = () => {
  return (
    <div className="home">
      <section className="hero bg-dark text-white text-center py-5">
        <h1>Welcome to GoPredict IPL Prediction System</h1>
        <p className="lead">Get accurate predictions, view team details, and check out the IPL Points Table!</p>
        <a href="#features" className="btn btn-warning btn-lg mt-3">Explore Now</a>
      </section>
      
      <section id="features" className="container text-center my-5">
        <h2>Features</h2>
        <div className="row">
          <div className="col-md-4">
            <h3>Match Predictions</h3>
            <p>Real-time predictions and analysis.</p>
          </div>
          <div className="col-md-4">
            <h3>Points Table</h3>
            <p>Track team standings updated daily.</p>
          </div>
          <div className="col-md-4">
            <h3>Teams</h3>
            <p>Explore detailed team profiles and stats.</p>
          </div>
        </div>
      </section>
      

    </div>
  );
};

export default Home;
*/}

// src/components/Home.jsx
// src/components/Home.jsx
// src/components/Home.jsx
import React from 'react';
import { Link } from 'react-router-dom'; // Import Link for internal navigation
import './Home.css'; // Import the CSS file

const Home = () => {
  return (
    <div className="home">
      <section className="hero bg-dark text-white text-center py-5">
        <h1>Welcome to GoPredict IPL Prediction System</h1>
        <p className="lead">To get accurate predictions click get prediction</p>
        
        {/* Get Prediction Link */}
        <Link 
          to="/match-form" // Use Link to navigate to MatchForm
          className="btn btn-warning btn-lg mt-3"
        >
          Get Prediction
        </Link>
        
        {/* Explore Now External Link */}
        <p className="lead">Explore the world of iplt20, view team details, and check out the IPL Points Table!</p>
        <a 
          href="https://www.iplt20.com/" 
          target="_blank" 
          rel="noopener noreferrer" 
          className="btn btn-warning btn-lg mt-3"
        >
          Explore Now
        </a>
        
      </section>
    </div>
  );
};

export default Home;
