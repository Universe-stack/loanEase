import React from 'react';

const FilterBar = ({ onFilterChange, activeFilter }) => {
  const filters = [
    { label: 'All Loans', value: 'all' },
    { label: 'Available', value: 'Available' },
    { label: 'Pending', value: 'Pending' },
    { label: 'Paid', value: 'Paid' },
  ];

  return (
    <div className="flex items-center space-x-2 overflow-x-auto pb-2">
      {filters.map((filter) => (
        <button
          key={filter.value}
          onClick={() => onFilterChange(filter.value)}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-all whitespace-nowrap ${
            activeFilter === filter.value
              ? 'bg-text-dark! text-white!'
              : 'bg-white text-light hover:bg-gray-50 border border-gray-200'
          }`}
        >
          {filter.label}
        </button>
      ))}
    </div>
  );
};

export default FilterBar;
