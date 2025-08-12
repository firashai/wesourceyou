import React from 'react';
import Hero from '../components/Hero';
import Features from '../components/Features';
import Marketplace from '../components/Marketplace';
import RegistrationForms from '../components/RegistrationForms';

const HomePage: React.FC = () => {
  return (
    <div>
      <Hero />
      <Features />
      <Marketplace />
      <RegistrationForms />
    </div>
  );
};

export default HomePage;