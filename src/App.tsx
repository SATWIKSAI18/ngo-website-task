import React, { useState } from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import ServicesSection from './components/ServicesSection';
import TestimonialsSection from './components/TestimonialsSection';
import AboutSection from './components/AboutSection';
import VolunteerForm from './components/VolunteerForm';
import Footer from './components/Footer';

function App() {
  const [activeSection, setActiveSection] = useState('home');

  const renderActiveSection = () => {
    switch (activeSection) {
      case 'home':
        return (
          <>
            <HeroSection onSectionChange={setActiveSection} />
            <ServicesSection />
            <TestimonialsSection />
          </>
        );
      case 'about':
        return <AboutSection />;
      case 'volunteer':
        return <VolunteerForm />;
      default:
        return (
          <>
            <HeroSection onSectionChange={setActiveSection} />
            <ServicesSection />
            <TestimonialsSection />
          </>
        );
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <Navbar activeSection={activeSection} onSectionChange={setActiveSection} />
      <main className="pt-16">
        {renderActiveSection()}
      </main>
      <Footer />
    </div>
  );
}

export default App;