import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Features from './components/Features';
import Authority from './components/Authority';
import Urgency from './components/Urgency';
import OptIn from './components/OptIn';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-black text-white font-sans">
      <Header />
      <Hero />
      <Features />
      <Authority />
      <Urgency />
      <OptIn />
      <Footer />
    </div>
  );
}

export default App;