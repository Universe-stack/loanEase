import React, { useState } from 'react';
import { 
  FiBell, 
  FiChevronDown, 
  FiUser,
  FiLogOut,
  FiSettings,
  FiHome,
  FiMenu
} from 'react-icons/fi';

// ==================== HEADER COMPONENT ====================
export const Header = ({ 
  currentPath = '/dashboard', 
  onNavigate = () => {},
  onMenuToggle = () => {},
  isSidebarOpen = false
}) => {
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);

  // Mock user data - replace with actual user context
  const user = {
    name: 'Adedeji',
    email: 'adedeji@loanease.com',
    avatar: null // Set to null to show initials
  };

  // Mock notifications
  const notifications = [
    { id: 1, message: 'Your loan request has been approved', time: '2 hours ago', unread: true },
    { id: 2, message: 'Payment reminder: Due in 3 days', time: '1 day ago', unread: true },
    { id: 3, message: 'New loan offers available', time: '3 days ago', unread: false }
  ];

  const unreadCount = notifications.filter(n => n.unread).length;

  const handleLogout = () => {
    onNavigate('/');
  };

  const getInitials = (name) => {
    return name
      .split(' ')
      .map(n => n[0])
      .join('')
      .toUpperCase();
  };

  // Don't show header on welcome page
  if (currentPath === '/') {
    return null;
  }

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-40">
      <div className="px-4 sm:px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Left: Hamburger Menu (Mobile/Tablet) */}
          <div className="flex items-center">
            <button
              onClick={onMenuToggle}
              className="lg:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors mr-3"
              aria-label="Toggle sidebar"
            >
              <FiMenu className="w-6 h-6 text-[#64748B]" />
            </button>
          </div>

          {/* Right: Notifications, Profile */}
          <div className="flex items-center space-x-4 sm:space-x-6">

            {/* Notifications */}
            <div className="relative">
              <button
                onClick={() => {
                  setShowNotifications(!showNotifications);
                  setShowProfileMenu(false);
                }}
                className="relative p-2 text-[#64748B] hover:text-[#6B3EFF] transition-colors"
              >
                <FiBell className="w-6 h-6" />
                {unreadCount > 0 && (
                  <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
                )}
              </button>

              {/* Notifications Dropdown */}
              {showNotifications && (
                <>
                  <div 
                    className="fixed inset-0 z-40" 
                    onClick={() => setShowNotifications(false)}
                  />
                  <div className="absolute right-0 mt-2 w-80 bg-white rounded-lg shadow-xl border border-gray-200 overflow-hidden z-50">
                    <div className="px-4 py-3 border-b border-gray-200">
                      <h3 className="font-semibold text-[#121212]">Notifications</h3>
                    </div>
                    <div className="max-h-96 overflow-y-auto">
                      {notifications.map((notification) => (
                        <div
                          key={notification.id}
                          className={`px-4 py-3 hover:bg-gray-50 cursor-pointer border-b border-gray-100 ${
                            notification.unread ? 'bg-blue-50' : ''
                          }`}
                        >
                          <p className="text-sm text-[#121212] mb-1">
                            {notification.message}
                          </p>
                          <span className="text-xs text-[#64748B]">{notification.time}</span>
                        </div>
                      ))}
                    </div>
                    <div className="px-4 py-3 text-center border-t border-gray-200">
                      <button className="text-sm text-[#6B3EFF] hover:underline font-medium">
                        View all notifications
                      </button>
                    </div>
                  </div>
                </>
              )}
            </div>

            {/* Profile Dropdown */}
            <div className="relative">
              <button
                onClick={() => {
                  setShowProfileMenu(!showProfileMenu);
                  setShowNotifications(false);
                }}
                className="flex items-center space-x-3 hover:bg-gray-50 rounded-lg px-3 py-2 transition-colors"
              >
                {/* Avatar */}
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#6B3EFF] to-[#007BFF] flex items-center justify-center text-white font-semibold">
                  {user.avatar ? (
                    <img
                      src={user.avatar}
                      alt={user.name}
                      className="w-full h-full rounded-full object-cover"
                    />
                  ) : (
                    getInitials(user.name)
                  )}
                </div>

                {/* Name & Dropdown Icon */}
                <div className="flex items-center space-x-2">
                  <span className="font-medium text-[#121212]">{user.name}</span>
                  <FiChevronDown className="w-4 h-4 text-[#64748B]" />
                </div>
              </button>

              {/* Profile Dropdown Menu */}
              {showProfileMenu && (
                <>
                  <div 
                    className="fixed inset-0 z-40" 
                    onClick={() => setShowProfileMenu(false)}
                  />
                  <div className="absolute right-0 mt-2 w-64 bg-white rounded-lg shadow-xl border border-gray-200 overflow-hidden z-50">
                    {/* User Info */}
                    <div className="px-4 py-3 border-b border-gray-200 bg-gray-50">
                      <p className="font-semibold text-[#121212]">{user.name}</p>
                      <p className="text-sm text-[#64748B]">{user.email}</p>
                    </div>

                    {/* Menu Items */}
                    <div className="py-2">
                      <button
                        onClick={() => {
                          onNavigate('/dashboard');
                          setShowProfileMenu(false);
                        }}
                        className="w-full flex items-center space-x-3 px-4 py-2.5 hover:bg-gray-50 transition-colors text-left"
                      >
                        <FiHome className="w-4 h-4 text-[#64748B]" />
                        <span className="text-sm text-[#121212]">Dashboard</span>
                      </button>

                      <button
                        onClick={() => {
                          onNavigate('/profile');
                          setShowProfileMenu(false);
                        }}
                        className="w-full flex items-center space-x-3 px-4 py-2.5 hover:bg-gray-50 transition-colors text-left"
                      >
                        <FiUser className="w-4 h-4 text-[#64748B]" />
                        <span className="text-sm text-[#121212]">My Profile</span>
                      </button>

                      <button
                        onClick={() => {
                          onNavigate('/settings');
                          setShowProfileMenu(false);
                        }}
                        className="w-full flex items-center space-x-3 px-4 py-2.5 hover:bg-gray-50 transition-colors text-left"
                      >
                        <FiSettings className="w-4 h-4 text-[#64748B]" />
                        <span className="text-sm text-[#121212]">Settings</span>
                      </button>
                    </div>

                    {/* Logout */}
                    <div className="border-t border-gray-200">
                      <button
                        onClick={handleLogout}
                        className="w-full flex items-center space-x-3 px-4 py-2.5 hover:bg-red-50 transition-colors text-red-600 text-left"
                      >
                        <FiLogOut className="w-4 h-4" />
                        <span className="text-sm font-medium">Logout</span>
                      </button>
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};