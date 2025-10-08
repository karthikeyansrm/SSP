import React, { useState } from "react";
import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import HeroSection from "./components/HeroSection";
import Dashboard from "./components/Dashboard";
import Footer from "./components/Footer";
import { Toaster } from "./components/ui/toaster";

const SkillPassportDashboard = () => {
  const [activeTab, setActiveTab] = useState('skills');

  return (
    <div className="min-h-screen bg-gray-50">
      <Header activeTab={activeTab} setActiveTab={setActiveTab} />
      <HeroSection />
      <Dashboard />
      <Footer />
      <Toaster />
    </div>
  );
};

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<SkillPassportDashboard />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
