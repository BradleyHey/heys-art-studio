import React from 'react';
import Header from './components/Header/Header';
import Hero from './components/Hero/Hero';
import About from './components/About/About';
import Gallery from './components/Gallery/Gallery';
import Lessons from './components/Lessons/Lessons';
import Footer from './components/Footer/Footer';
import './App.css';

const App: React.FC = () => {
  return (
    <div className="app-container">
      <Header />
      <main>
        <Hero />
        <About />
        <Lessons />
        <Gallery />
      </main>
      <Footer />
    </div>
  );
};

export default App;
