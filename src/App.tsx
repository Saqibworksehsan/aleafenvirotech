import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import Products from './pages/Products';
import Contact from './pages/Contact';

const App: React.FC = () => {
  const footerLinks = [
    { label: "LinkedIn", url: "https://www.linkedin.com/company/aleaf-envirotech/" },
    { label: "Brochure", url: "/downloads/ALEAF-BioCulture-brochure.pdf" },
    { label: "Case Studies", url: "/case-studies" }
  ];

  return (
    <Router basename="/aleafenvirotech">   {/* 👈 add this */}
      <div className="font-['Inter']">
        <Header />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/products" element={<Products />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>
        <Footer 
          links={footerLinks} 
          copyright="© 2025 ALEAF EnviroTech. Engineering that preserves nature." 
        />
      </div>
    </Router>
  );
};

export default App;