import React from 'react';
import './Hero.css';

const Hero = () => {
    return (
        <section className="hero-container">
            <div className="hero-background">
                <div className="hero-content-wrapper">


                    <div className="hero-text-side">
                        <h1 className="hero-main-title">
                            Making education easier <br />
                            the way possible <br />
                            <span className="intensively-box">Entensively</span>
                        </h1>
                        <p className="hero-tagline">
                            Reach out as the most competent & passionate mentors
                        </p>
                        <div className="hero-btn-group">
                            <button className="btn-white-fill">Free consultation</button>
                            <button className="btn-video-play">
                                <span className="play-triangle">▶</span> How we work
                            </button>
                        </div>
                    </div>

                    {/* Admission Form   */}
                    <div className="admission-form-container">
                        <div className="form-inner">
                            <h3>Let's turned your education with us</h3>
                            <p className="form-sub">Enter basic details for admission enquiry</p>

                            <div className="input-grid">
                                <input type="text" placeholder="First Name" />
                                <input type="text" placeholder="Last Name" />
                            </div>

                            <div className="input-grid">
                                <input type="email" placeholder="Email" />
                                <input type="text" placeholder="Mobile" />
                            </div>

                            <select className="course-select">
                                <option>Select Course Type</option>
                            </select>

                            <textarea className="message-area" placeholder="Message"></textarea>

                            <button className="form-submit-btn">SUBMIT</button>
                        </div>
                    </div>
                </div>
            </div>

            <div className="hero-curve-divider">
                <svg
                    viewBox="0 0 1440 120"
                    preserveAspectRatio="none"
                    xmlns="http://www.w3.org/2000/svg"
                >
                    {/* M0,120: Start at bottom left.
      L0,100: Move up slightly.
      Q720,-30 1440,100: 
        One single smooth motion from left (100) to right (100).
        The Q720,-30 creates that exact wide, gentle dome shape.
      L1440,120: Move to bottom right.
      Z: Close the shape.
    */}
                    <path
                        d="M0,120 L0,100 Q720,-30 1440,100 L1440,120 Z"
                        fill="#ffffff"
                    />
                </svg>
            </div>
        </section>
    );
};

export default Hero;