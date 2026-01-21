import React from 'react';
import './App.css';
import Header from './components/Header';
import Hero from './components/Hero';
import Reviews from './components/Reviews';
import HowItWorks from './components/HowItWorks';
import ServiceAreas from './components/ServiceAreas';
import Blog from './components/Blog';
import FAQ from './components/FAQ';
import BottomSection from './components/BottomSection';
import Footer from './components/Footer';

function App() {
  return (
    <div className="App">
      <Header />
      <section id="home">
        <Hero />
      </section>
      <section id="reviews">
        <Reviews />
      </section>
      <section id="services">
        <HowItWorks />
      </section>
      <section id="areas">
        <ServiceAreas />
      </section>
      <section id="faq">
        <FAQ />
      </section>
      <section id="blog">
        <Blog />
      </section>
      <section id="contact-bottom">
        <BottomSection />
      </section>
      <Footer />
    </div>
  );
}

export default App;
