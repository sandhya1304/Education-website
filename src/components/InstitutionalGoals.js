import React from 'react';
import './InstitutionalGoals.css';

import touchIcon from '../assets/images/touch.png';
import studentIcon from '../assets/images/student.png';
import maleIcon from '../assets/images/male.png';
import internetIcon from '../assets/images/internet.png';

const InstitutionalGoals = () => {
  const goals = [
    {
      title: "Hands-on learning",
      description: "We will provide our students with opportunities for real world experience.",
      icon: touchIcon
    },
    {
      title: "Student Engagement",
      description: "We will create highly-engaging environments for students in all programs.",
      icon: studentIcon
    },
    {
      title: "Experienced Staff",
      description: "In order to shape the future of each and every student bright.",
      icon: maleIcon
    },
    {
      title: "Globalization",
      description: "We will build intentional connections between our college and the rest of the world that will better equip our students.",
      icon: internetIcon
    }
  ];

  return (
    <section className="goals-section">
      <div className="goals-container">
        <div className="goals-header">
          <p className="goals-subtitle">INSTITUTIONAL GOALS</p>
          <h2 className="goals-main-title">
            Well, <span className="text-orange">lots of reasons</span>, but most
            <span className="text-orange"> importantly</span> because..
          </h2>
        </div>

        <div className="goals-grid">
          {goals.map((goal, index) => (
            <div key={index} className="goal-card">
              <div className="goal-icon-wrapper">
                <img src={goal.icon} alt={goal.title} />
              </div>
              <h3 className="goal-card-title">{goal.title}</h3>
              <p className="goal-card-description">{goal.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default InstitutionalGoals;