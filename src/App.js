import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import './App.css';
import InstitutionalGoals from './components/InstitutionalGoals';
import WelcomeSection from './components/WelcomeSection';

function App() {
  return (
    <div className="App">
      <Navbar />
      <Hero />
      <InstitutionalGoals />
      <WelcomeSection />
    </div>
  );
}

export default App;