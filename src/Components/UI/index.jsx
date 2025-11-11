import React from 'react';
import { 
  FiX, FiCheck, FiAlertCircle, FiInfo, FiChevronDown,
  FiUsers, FiDollarSign, FiClock, FiCheckCircle,
  FiFilter, FiSearch
} from 'react-icons/fi';

// ==================== BUTTON COMPONENT ====================
export const Button = ({ 
  children, 
  variant = 'primary', 
  size = 'md', 
  fullWidth = false,
  disabled = false,
  onClick,
  type = 'button',
  leftIcon,
  rightIcon,
  className = ''
}) => {
  const baseStyles = 'inline-flex items-center justify-center font-medium rounded-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed';
  
  const variants = {
    primary: 'bg-[#6B3EFF] text-white hover:bg-[#5a32d9] focus:ring-[#6B3EFF]',
    secondary: 'bg-[#007BFF] text-white hover:bg-[#0066d9] focus:ring-[#007BFF]',
    outline: 'border-2 border-[#6B3EFF] text-[#6B3EFF] hover:bg-[#6B3EFF] hover:text-white',
    ghost: 'text-[#64748B] hover:bg-gray-100',
    danger: 'bg-red-500 text-white hover:bg-red-600 focus:ring-red-500',
    success: 'bg-green-500 text-white hover:bg-green-600 focus:ring-green-500'
  };
  
  const sizes = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-4 py-2 text-base',
    lg: 'px-6 py-3 text-lg'
  };
  
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${fullWidth ? 'w-full' : ''} ${className}`}
    >
      {leftIcon && <span className="mr-2">{leftIcon}</span>}
      {children}
      {rightIcon && <span className="ml-2">{rightIcon}</span>}
    </button>
  );
};

// ==================== CARD COMPONENT ====================
export const Card = ({ children, className = '', hover = false, onClick }) => {
  return (
    <div 
      onClick={onClick}
      className={`bg-white rounded-lg shadow-[0_4px_12px_rgba(0,0,0,0.05)] p-6 ${hover ? 'hover:shadow-lg transition-shadow duration-200 cursor-pointer' : ''} ${className}`}
    >
      {children}
    </div>
  );
};

// ==================== STAT CARD COMPONENT ====================
export const StatCard = ({ icon, label, value, color = 'purple', className = '' }) => {
  const colorStyles = {
    purple: 'bg-purple-100 text-purple-600',
    blue: 'bg-blue-100 text-blue-600',
    orange: 'bg-orange-100 text-orange-600',
    pink: 'bg-pink-100 text-pink-600',
    green: 'bg-green-100 text-green-600'
  };
  
  return (
    <Card className={className}>
      <div className="flex items-start space-x-4">
        <div className={`p-3 rounded-full ${colorStyles[color]}`}>
          {icon}
        </div>
        <div>
          <p className="text-sm text-[#64748B] uppercase tracking-wide">{label}</p>
          <p className="text-2xl font-bold text-[#121212] mt-1">{value}</p>
        </div>
      </div>
    </Card>
  );
};

// ==================== BADGE COMPONENT ====================
export const Badge = ({ children, variant = 'default', size = 'md' }) => {
  const variants = {
    default: 'bg-gray-100 text-gray-700',
    success: 'bg-green-100 text-green-700',
    warning: 'bg-yellow-100 text-yellow-700',
    danger: 'bg-red-100 text-red-700',
    info: 'bg-blue-100 text-blue-700',
    purple: 'bg-purple-100 text-purple-700'
  };
  
  const sizes = {
    sm: 'px-2 py-0.5 text-xs',
    md: 'px-3 py-1 text-sm',
    lg: 'px-4 py-1.5 text-base'
  };
  
  return (
    <span className={`inline-flex items-center font-medium rounded-full ${variants[variant]} ${sizes[size]}`}>
      {children}
    </span>
  );
};

// ==================== INPUT COMPONENT ====================
export const Input = ({ 
  label, 
  type = 'text', 
  placeholder, 
  value, 
  onChange,
  error,
  disabled = false,
  leftIcon,
  rightIcon,
  className = ''
}) => {
  return (
    <div className={`w-full ${className}`}>
      {label && (
        <label className="block text-sm font-medium text-[#121212] mb-2">
          {label}
        </label>
      )}
      <div className="relative">
        {leftIcon && (
          <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-[#64748B]">
            {leftIcon}
          </div>
        )}
        <input
          type={type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          disabled={disabled}
          className={`w-full px-4 py-2 ${leftIcon ? 'pl-10' : ''} ${rightIcon ? 'pr-10' : ''} border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#6B3EFF] focus:border-transparent disabled:bg-gray-100 disabled:cursor-not-allowed transition-all`}
        />
        {rightIcon && (
          <div className="absolute right-3 top-1/2 transform -translate-y-1/2 text-[#64748B]">
            {rightIcon}
          </div>
        )}
      </div>
      {error && (
        <p className="mt-1 text-sm text-red-500 flex items-center">
          <FiAlertCircle className="mr-1" /> {error}
        </p>
      )}
    </div>
  );
};

// ==================== CHECKBOX COMPONENT ====================
export const Checkbox = ({ label, checked, onChange, disabled = false }) => {
  return (
    <label className="flex items-center cursor-pointer">
      <input
        type="checkbox"
        checked={checked}
        onChange={onChange}
        disabled={disabled}
        className="w-5 h-5 text-[#6B3EFF] border-gray-300 rounded focus:ring-[#6B3EFF] focus:ring-2 cursor-pointer disabled:cursor-not-allowed"
      />
      {label && (
        <span className="ml-3 text-sm text-[#121212]">{label}</span>
      )}
    </label>
  );
};

// ==================== MODAL COMPONENT ====================
export const Modal = ({ isOpen, onClose, title, children, size = 'md' }) => {
  if (!isOpen) return null;
  
  const sizes = {
    sm: 'max-w-md',
    md: 'max-w-lg',
    lg: 'max-w-2xl',
    xl: 'max-w-4xl'
  };
  
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      />
      
      {/* Modal Content */}
      <div className={`relative bg-white rounded-xl shadow-2xl w-full ${sizes[size]} mx-4 max-h-[90vh] overflow-hidden flex flex-col`}>
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b">
          <h3 className="text-xl font-bold text-[#121212]">{title}</h3>
          <button
            onClick={onClose}
            className="p-1 rounded-lg hover:bg-gray-100 transition-colors"
          >
            <FiX className="w-5 h-5" />
          </button>
        </div>
        
        {/* Body */}
        <div className="p-6 overflow-y-auto flex-1">
          {children}
        </div>
      </div>
    </div>
  );
};



// ==================== TABLE COMPONENT ====================
export const Table = ({ columns, data, onRowClick }) => {
  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead>
          <tr className="border-b border-gray-200">
            {columns.map((column, index) => (
              <th
                key={index}
                className="px-6 py-4 text-left text-xs font-semibold text-[#64748B] uppercase tracking-wider"
              >
                <div className="flex items-center space-x-1">
                  <span>{column.header}</span>
                  {column.sortable && <FiFilter className="w-3 h-3" />}
                </div>
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-gray-200">
          {data.map((row, rowIndex) => (
            <tr
              key={rowIndex}
              onClick={() => onRowClick?.(row)}
              className={`${onRowClick ? 'cursor-pointer hover:bg-gray-50' : ''} transition-colors`}
            >
              {columns.map((column, colIndex) => (
                <td key={colIndex} className="px-6 py-4 whitespace-nowrap text-sm text-[#121212]">
                  {column.render ? column.render(row) : row[column.accessor]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

// ==================== LOADING SPINNER ====================
export const Spinner = ({ size = 'md', className = '' }) => {
  const sizes = {
    sm: 'w-4 h-4',
    md: 'w-8 h-8',
    lg: 'w-12 h-12'
  };
  
  return (
    <div className={`${sizes[size]} ${className}`}>
      <div className="animate-spin rounded-full border-4 border-gray-200 border-t-[#6B3EFF] h-full w-full"></div>
    </div>
  );
};

// ==================== SEARCH BAR ====================
export const SearchBar = ({ placeholder = 'Search...', value, onChange, onSearch }) => {
  return (
    <div className="relative">
      <Input
        type="text"
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        leftIcon={<FiSearch />}
        className="min-w-[300px]"
      />
      {onSearch && (
        <Button
          onClick={onSearch}
          variant="primary"
          size="sm"
          className="absolute right-2 top-1/2 transform -translate-y-1/2"
        >
          Search
        </Button>
      )}
    </div>
  );
};