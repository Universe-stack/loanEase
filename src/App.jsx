import { BrowserRouter as Router, Routes, Route, useLocation, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { Sidebar } from "../src/Components/Sidebar";
import { Header } from "../src/Components/Header";
import Welcome from "../src/pages/Welcome";
import Dashboard from "../src/pages/Dashboard";
import LoanDetails from "../src/pages/LoanDetails";
import MyLoans from "./pages/MyLoans";
import { Toaster } from "react-hot-toast";

function AppContent() {
  const [sidebarOpen, setSidebarOpen] = useState(() => {
    // Start open on desktop (lg breakpoint), closed on mobile/tablet
    if (typeof window !== 'undefined') {
      return window.innerWidth >= 1024;
    }
    return true;
  });
  const location = useLocation();
  const navigate = useNavigate();

  // Handle window resize to adjust sidebar state
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setSidebarOpen(true);
      } else {
        setSidebarOpen(false);
      }
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Hide sidebar/header on welcome page
  if (location.pathname === '/') {
    return <Welcome />;
  }

  return (
    <div className="flex h-screen bg-[#F9FAFB] overflow-hidden">
      <Toaster position="top-right" />
      {/* Sidebar - Persists across all pages */}
      <Sidebar 
        isOpen={sidebarOpen} 
        onToggle={() => setSidebarOpen(!sidebarOpen)}
        currentPath={location.pathname}
        onNavigate={navigate}
      />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header - Persists across all pages */}
        <Header 
          onMenuToggle={() => setSidebarOpen(!sidebarOpen)}
          isSidebarOpen={sidebarOpen}
          currentPath={location.pathname}
          onNavigate={navigate}
        />

        {/* Page Content - Changes based on route */}
        <main className="flex-1 overflow-y-auto">
          <div className="p-4 lg:p-8">
            <Routes>
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/loan/:id" element={<LoanDetails />} />
              <Route path="/my-loans" element={<MyLoans />} />
            </Routes>
          </div>
        </main>
      </div>
    </div>
  );
}

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

export default App;