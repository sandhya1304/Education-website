import React from 'react';
import './Navbar.css';

import shieldIcon from '../assets/images/shield.png';
import graduationIcon from '../assets/images/graduation-cap.png';
import studentIcon from '../assets/images/man-with-child.png';
import touchIcon from '../assets/images/abacus.png';
import admissionIcon from '../assets/images/checklist.png'; 

const Navbar = () => {
    const topIcons = [
        { label: "DEFENCE ACADEMY", icon: shieldIcon },
        { label: "JUNIOR COLLEGE", icon: graduationIcon },
        { label: "SCHOOL", icon: studentIcon },
        { label: "PRE SCHOOL", icon: touchIcon },
        { label: "ADMISSION FORM", icon: admissionIcon }
    ];

    const menuItems = ["Home", "About", "Admission", "Courses", "Facilities", "News & Events", "Contact"];

    return (
        <header className="navbar-wrapper">
            <div className="navbar-container">
                <div className="top-section">
                    <div className="logo">Logo</div>
                    <div className="icon-group">
                        {topIcons.map((item, index) => (
                            <div key={index} className="icon-box">
                                <img 
                                    src={item.icon} 
                                    alt={item.label} 
                                    className="nav-custom-icon" 
                                />
                                <span className="icon-label">{item.label}</span>
                            </div>
                        ))}
                    </div>
                </div>


                <div className="bottom-section">
                    <ul className="nav-menu">
                        {menuItems.map((item, index) => (
                            <li key={index} className="nav-item">
                                {item}
                                {(item === "Home" || item === "About") && <span className="chevron">⌄</span>}
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </header>
    );
};

export default Navbar;