import React, { useState } from 'react';
import { 
  FiHome, 
  FiDollarSign, 
  FiFileText, 
  FiClock,
  FiMenu,
  FiX,
  FiChevronLeft,
  FiChevronRight,
  FiTrendingUp,
  FiCheckCircle,
  FiSearch,
  FiBell,
  FiUser,
  FiBook
} from 'react-icons/fi';

// ==================== SIDEBAR COMPONENT ====================
export const Sidebar = ({ isOpen, onToggle, currentPath = '/dashboard', onNavigate }) => {
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      console.log('Searching for:', searchQuery);
      // Close sidebar on mobile/tablet after search
      if (window.innerWidth < 1024) {
        onToggle();
      }
    }
  };
  const menuItems = [
    { 
      icon: <FiHome size={20} />, 
      label: 'Dashboard', 
      path: '/dashboard',
      active: true 
    },
    { 
      icon: <FiFileText size={20} />, 
      label: 'My Loans', 
      path: '/my-loans',
      active: false 
    },
    { 
      icon: <FiClock size={20} />, 
      label: 'Loan Requests', 
      path: '/loan-requests',
      active: false 
    },
    { 
      icon: <FiUser size={20} />, 
      label: 'Profile', 
      path: '/profile',
      active: false 
    }
  ];

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 lg:hidden"
          onClick={onToggle}
        />
      )}

      {/* Sidebar */}
      <aside 
        className={`
          fixed lg:sticky top-0 left-0 h-screen bg-white border-r border-gray-200 
          transition-all duration-300 ease-in-out z-50 
          ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
          ${isOpen ? 'w-64' : 'w-64 lg:w-20'}
        `}
      >
        <div className="flex flex-col h-full ">
          {/* Logo Area */}
          <div className=" flex items-center justify-between px-4 border-b border-gray-200 py-6">
            {isOpen && (
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-gradient-to-br from-[#6B3EFF] to-[#007BFF] rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-lg">L</span>
                </div>
                <span className="text-xl font-bold text-[#121212]">LoanEase</span>
              </div>
            )}
            
            {/* Toggle Button */}
            <button
              onClick={onToggle}
              className="p-2 rounded-lg hover:bg-gray-100 transition-colors lg:block"
            >
              {isOpen ? (
                <FiChevronLeft className="w-5 h-5 text-[#64748B]" />
              ) : (
                <FiChevronRight className="w-5 h-5 text-[#64748B]" />
              )}
            </button>
          </div>

          {/* Search Bar - Only visible when sidebar is open */}
          {isOpen && (
            <div className="px-4 py-4 border-b border-gray-200">
              <form onSubmit={handleSearch} className="flex gap-2">
                <div className="flex-1 relative">
                  <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-[#64748B] w-4 h-4" />
                  <input
                    type="text"
                    placeholder="Search for anything"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#6B3EFF] focus:border-transparent transition-all text-sm"
                  />
                </div>
                <button
                  type="submit"
                  className="px-4 py-2 bg-[#6B3EFF] hover:bg-[#5831d9] text-white rounded-lg transition-colors"
                  aria-label="Search"
                >
                  <FiSearch className="w-4 h-4" />
                </button>
              </form>
            </div>
          )}

          {/* Menu Items */}
          <nav className="flex-1 gap-4 mt-4 px-3 py-4 space-y-1 overflow-y-auto">
            {menuItems.map((item, index) => (
              <button
                key={index}
                onClick={() => {
                  onNavigate?.(item.path);
                  if (window.innerWidth < 1024) {
                    onToggle();
                  }
                }}
                className={`
                  w-full flex justify-start items-center space-x-3 py-3 rounded-lg
                  transition-all my-4 duration-200 group px-2!
                  ${currentPath === item.path 
                    ? 'bg-[#6B3EFF]/10 text-[#6B3EFF] border-l-4 border-[#6B3EFF]' 
                    : 'text-[#64748B] hover:bg-gray-50 hover:text-[#121212]'
                  }
                `}
              >
                <span className={currentPath === item.path ? 'text-[#6B3EFF]' : 'text-[#64748B] group-hover:text-[#121212]'}>
                  {item.icon}
                </span>
                {isOpen && (
                  <span className="font-medium text-sm whitespace-nowrap">
                    {item.label}
                  </span>
                )}
              </button>
            ))}

            {/* Docs Link - Only visible on mobile/tablet */}
            <div className="lg:hidden mt-2">
              <button
                onClick={() => {
                  onNavigate?.('/docs');
                  if (window.innerWidth < 1024) {
                    onToggle();
                  }
                }}
                className="w-full flex justify-start items-center space-x-3 py-3 rounded-lg transition-all duration-200 group px-2 text-[#64748B] hover:bg-gray-50 hover:text-[#121212]"
              >
                <span className="text-[#64748B] group-hover:text-[#121212]">
                  <FiBook size={20} />
                </span>
                {isOpen && (
                  <span className="font-medium text-sm whitespace-nowrap">Docs</span>
                )}
              </button>
            </div>
          </nav>

          {/* Bottom User Section - Only show when expanded */}
          {isOpen && (
            <div className="p-4 border-t border-gray-200">
              <div className="flex items-center space-x-3 p-3 rounded-lg bg-gray-50">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#6B3EFF] to-[#007BFF] flex items-center justify-center text-white font-semibold">
                  AD
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-[#121212] truncate">Adedeji</p>
                  <p className="text-xs text-[#64748B] truncate">View Profile</p>
                </div>
              </div>
            </div>
          )}
        </div>
      </aside>
    </>
  );
};