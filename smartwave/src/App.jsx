import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { DollarSign } from "lucide-react";
import "./index.css";

// Home Page
function Home() {
  return (
    <motion.div
      initial={{ y: 50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="page p-6"
    >
      <h1 className="text-4xl font-bold mb-4 text-left">Welcome to SmartWave</h1>
      <p className="text-lg mb-6 text-left">
        SmartWave helps you track your budget easily and plan for monetization.
      </p>
      <Link
        to="/calculator"
        className="btn-primary inline-block"
      >
        Go to Budget Calculator
      </Link>
    </motion.div>
  );
}

// Budget Calculator Page
function Calculator() {
  return (
    <motion.div
      initial={{ y: 50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="page p-6"
    >
      <h2 className="text-2xl font-bold mb-4 flex items-center gap-2 text-left">
        <DollarSign /> Budget Calculator
      </h2>
      <p className="text-left">
        Here you can input your income and expenses to calculate your budget.
      </p>
      {/* Add actual calculator functionality here */}
    </motion.div>
  );
}

// Monetization Info Page
function Monetization() {
  return (
    <motion.div
      initial={{ y: 50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="page p-6"
    >
      <h2 className="text-2xl font-bold mb-4 text-left">Monetization</h2>
      <p className="text-left">
        This section explains how SmartWave can generate revenue and be monetized.
      </p>
      <ul className="list-disc ml-6 text-left mt-2">
        <li>Subscription Plans</li>
        <li>Premium Features</li>
        <li>Affiliate Links</li>
      </ul>
    </motion.div>
  );
}

export default function App() {
  return (
    <Router>
      <nav className="nav bg-gray-200 p-4 mb-6 flex gap-4">
        <Link to="/" className="nav-link">Home</Link>
        <Link to="/calculator" className="nav-link">Calculator</Link>
        <Link to="/monetization" className="nav-link">Monetization</Link>
      </nav>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/calculator" element={<Calculator />} />
        <Route path="/monetization" element={<Monetization />} />
      </Routes>
    </Router>
  );
}
