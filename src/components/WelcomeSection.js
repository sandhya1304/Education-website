import React from 'react';
import './WelcomeSection.css';
import avtar from '../assets/images/avtar.jpg';

const WelcomeSection = () => {
  return (
    <section className="welcome-section">

      <div className="welcome-unified-card">


        <div className="welcome-image-wrapper">
          <img src={avtar} alt="Instructor" className="welcome-main-photo" />
        </div>


        <div className="welcome-content-wrapper">
          <div className="welcome-text-body">
            <h2 className="welcome-title">
              Welcome to <span className="highlight-orange">Training School</span>
            </h2>

            <p className="welcome-paragraph">
              Students study at Mishri Shikshan Prasarak Mandal for a broad variety of reasons.
              Many have no intention of graduating, but rather seek particular skills, college
              credits or other outcomes. However, we desire to have the following impact on
              all of our students weather of their financial status. We will have the best
              opportunity to achieve these aspirations in the lives of those students who
              pursue an entire degree or certificate, completing a coherent curriculum and
              the educational experiences provided across the spectrum of courses.
            </p>
          </div>

          <div className="experience-badge">
            <div className="exp-number">
              29 <span className="exp-unit">years</span>
            </div>
            <div className="exp-label">WORK EXPERIENCE</div>
            <a href="#guide" className="guide-link">Get Free Guide &rarr;</a>
          </div>
        </div>

      </div>
    </section>
  );
};

export default WelcomeSection;