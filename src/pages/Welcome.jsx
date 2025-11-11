import React from 'react'
import { useNavigate } from "react-router-dom";

export default function Welcome() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen max-w-screen m-auto flex flex-col items-center justify-center bg-primary text-white font-['Instrument_Sans']">
      <h1 className="text-5xl font-bold mb-4">Loanease</h1>
      <p className="text-lg mb-8">Smart, simple, and stress-free loans.</p>
      <button
        onClick={() => navigate("/dashboard")}
        className="px-8 py-3 bg-white text-primary font-semibold rounded-lg shadow-md hover:bg-indigo-100 transition-all"
      >
        Get Started
      </button>
    </div>
  );
}
