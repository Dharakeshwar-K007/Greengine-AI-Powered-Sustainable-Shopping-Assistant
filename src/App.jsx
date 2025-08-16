import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import LocalImage from "./logo.jpg";

import HowItWorks from "./pages/HowItWorks";
import Suggestions from "./pages/Suggestions";
import Resources from "./pages/Resources";
import Tips from "./pages/Tips";
import SignIn from "./pages/SignIn";

function Home({ darkMode, uploadedFile, handleFileUpload, manualInput, handleInputChange }) {
  return (
    <>
      {/* HERO SECTION */}
      <section className="grid grid-cols-1 md:grid-cols-2 items-center px-8 md:px-20 py-14 bg-green-50">
        <div>
          <h2 className="text-4xl font-bold text-gray-800">
            Experience a smarter way to <span className="text-green-700">shop sustainably</span>
          </h2>
          <p className="mt-4 text-gray-600">
            Upload receipts or input your items manually and get AI-powered eco-friendly suggestions to shop greener.
          </p>
          <button className="mt-6 bg-green-700 text-white px-6 py-3 rounded font-semibold hover:bg-green-800 transition">
            Try Greengine Now
          </button>
        </div>
        <div className="flex justify-center mt-10 md:mt-0">
          <img
            src={LocalImage}
            alt="Eco shopping"
            className="w-80 rounded-full shadow-lg"
          />
        </div>
      </section>

      {/* MAIN CONTENT */}
      <main className="max-w-4xl mx-auto px-6 py-12 space-y-10">
        {/* Upload Section */}
        <section className="bg-white shadow-md rounded-lg p-6">
          <h3 className="text-xl font-semibold text-gray-800 mb-3">📎 Upload Your Receipt</h3>
          <input type="file" onChange={handleFileUpload} className="w-full border border-gray-300 rounded p-2" />
        </section>

        {/* Manual Input */}
        <section className="bg-white shadow-md rounded-lg p-6">
          <h3 className="text-xl font-semibold text-gray-800 mb-3">📝 Manual Entry</h3>
          <textarea
            value={manualInput}
            onChange={handleInputChange}
            className="w-full border border-gray-300 p-3 rounded resize-none"
            rows="4"
            placeholder="e.g., shampoo, aluminum foil, etc."
          />
        </section>
      </main>
    </>
  );
}

function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [uploadedFile, setUploadedFile] = useState(null);
  const [manualInput, setManualInput] = useState("");
  const [searchQuery, setSearchQuery] = useState("");

  const handleFileUpload = (e) => setUploadedFile(e.target.files[0]);
  const handleInputChange = (e) => setManualInput(e.target.value);

  return (
    <Router>
      <div className={`${darkMode ? "bg-[#1B1B1B] text-white" : "bg-[#F9FAFB] text-black"} min-h-screen font-sans`}>
        
        {/* NAVBAR */}
        <nav className="bg-white shadow-md sticky top-0 z-50">
          <div className="max-w-7xl mx-auto px-6 py-3 flex justify-between items-center">
            <div className="flex items-center space-x-3">
              <Link to="/" className="text-xl font-bold text-green-700">🌿 Greengine</Link>
              <ul className="hidden md:flex space-x-6 text-sm text-gray-700">
                <li><Link to="/how-it-works" className="hover:text-green-600 hover:underline transition">How it works</Link></li>
                <li><Link to="/suggestions" className="hover:text-green-600 hover:underline transition">Suggestions</Link></li>
                <li><Link to="/resources" className="hover:text-green-600 hover:underline transition">Resources</Link></li>
                <li><Link to="/tips" className="hover:text-green-600 hover:underline transition">Tips</Link></li>
              </ul>
            </div>
            <div className="flex items-center space-x-4">
              <input
                type="text"
                placeholder="Search..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="hidden md:block border border-gray-300 rounded px-3 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
              />
              <Link to="/signin">
                <button className="border border-gray-700 px-4 py-1 rounded hover:bg-green-100 transition text-sm">
                  🔒 Sign In
                </button>
              </Link>
            </div>
          </div>
        </nav>

        {/* ROUTES */}
        <Routes>
          <Route path="/" element={
            <Home
              darkMode={darkMode}
              uploadedFile={uploadedFile}
              handleFileUpload={handleFileUpload}
              manualInput={manualInput}
              handleInputChange={handleInputChange}
            />
          } />
          <Route path="/how-it-works" element={<HowItWorks />} />
          <Route path="/suggestions" element={<Suggestions />} />
          <Route path="/resources" element={<Resources />} />
          <Route path="/tips" element={<Tips />} />
          <Route path="/signin" element={<SignIn />} />
        </Routes>

        {/* FOOTER */}
        <footer className="text-center text-sm text-gray-600 py-6 border-t">
          © 2025 Greengine • Shop with purpose 🌱
        </footer>
      </div>
    </Router>
  );
}

export default App;
