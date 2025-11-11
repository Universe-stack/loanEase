import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { StatCard, Card, Button, Badge, Spinner, SearchBar } from '../Components/UI/index';
import { FiDollarSign, FiClock, FiTrendingUp, FiCheckCircle } from 'react-icons/fi';
import LoanCard from '../Components/UI/loancard';
import FilterBar from '../Components/UI/filterBar';
import { Loans as loansData } from "../data/loans.js";
import { seedAvailableLoansIfEmpty, getAvailableLoans } from '../utils/storage';

export default function Dashboard() {
  const [loans, setLoans] = useState([]);
  const [filteredLoans, setFilteredLoans] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState('all');
  const navigate = useNavigate();
  const location = useLocation();

  // Function to load loans
  const loadLoans = () => {
    setLoading(true);
    try {
      seedAvailableLoansIfEmpty(loansData);
      const available = getAvailableLoans();
      // Show all available loans in dashboard (regardless of acceptance status)
      // Fallback to seed data if available is empty or invalid
      if (Array.isArray(available) && available.length > 0) {
        setLoans(available);
      } else {
        // If localStorage is corrupted or empty, use seed data directly
        setLoans(loansData);
      }
    } catch (error) {
      console.error('Error loading loans:', error);
      setLoans(loansData);
    }
    setLoading(false);
  };

  // Load loans from LocalStorage or initial data
  useEffect(() => {
    loadLoans();
  }, [location.pathname]); // Refresh when navigating back to dashboard

  // Filter loans based on search and status
  useEffect(() => {
    let filtered = [...loans];

    if (activeFilter !== 'all') {
      filtered = filtered.filter((loan) => loan.status === activeFilter);
    }

    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(
        (loan) =>
          loan.loanType.toLowerCase().includes(query) ||
          loan.borrowerName.toLowerCase().includes(query) ||
          loan.bankName.toLowerCase().includes(query) ||
          loan.description.toLowerCase().includes(query)
      );
    }

    setFilteredLoans(filtered);
  }, [loans, searchQuery, activeFilter]);

  // Calculate statistics
  const stats = {
    total: loans.length,
    available: loans.filter((l) => l.status === 'Available').length,
    expiring: loans.filter((l) => l.status === 'expiring').length,
    totalAmount: loans.reduce((sum, l) => sum + l.amount, 0),
  };

  // Navigate to Loan Details
  const handleViewDetails = (loan) => {
    navigate(`/loan/${loan.id}`);
  };

  // Loading state
  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center h-96">
        <Spinner size="lg" />
        <p className="mt-4 text-text-light">Loading loans...</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className=" text-[2rem]! font-bold text-text-dark">Welcome there!</h1>
          <p className="text-text-light mt-1">
            Browse and request available loans
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Badge variant="info" size="md">
            {filteredLoans.length} Loan{filteredLoans.length !== 1 ? 's' : ''}
          </Badge>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
        <StatCard
          icon={<FiDollarSign size={24} />}
          label="Total Loans"
          value={stats.total}
          color="purple"
        />
        <StatCard
          icon={<FiTrendingUp size={24} />}
          label="Available"
          value={stats.available}
          color="green"
        />
        <StatCard
          icon={<FiClock size={24} />}
          label="Expiring"
          value={stats.expiring}
          color="orange"
        />
        <StatCard
          icon={<FiCheckCircle size={24} />}
          label="Total Value"
          value={`₦${(stats.totalAmount / 1000000).toFixed(1)}M`}
          color="blue"
        />
      </div>

      {/* Search and Filter Bar */}
      <Card className="space-y-4">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1">
            <SearchBar
              placeholder="Search by loan type, borrower, bank..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>
        <FilterBar activeFilter={activeFilter} onFilterChange={setActiveFilter} />
      </Card>

      {/* Loans Grid */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold text-text-dark">
            {activeFilter === 'all' ? 'All Loans' : `${activeFilter} Loans`}
          </h2>
          <span className="text-sm text-text-light">
            Showing {filteredLoans.length} of {loans.length}
          </span>
        </div>

        {filteredLoans.length === 0 ? (
          <Card className="text-center py-12">
            <FiDollarSign className="w-16 h-16 mx-auto text-text-light mb-4" />
            <h3 className="text-xl font-semibold text-text-dark mb-2">
              No Loans Found
            </h3>
            <p className="text-text-light mb-4">
              {searchQuery
                ? 'Try adjusting your search or filter criteria'
                : 'There are no loans matching your selected filter'}
            </p>
            {(searchQuery || activeFilter !== 'all') && (
              <Button
                variant="outline"
                onClick={() => {
                  setSearchQuery('');
                  setActiveFilter('all');
                }}
              >
                Clear Filters
              </Button>
            )}
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {filteredLoans.map((loan) => (
              <LoanCard
                key={loan.id}
                loan={loan}
                onViewDetails={handleViewDetails}
                onMarkPaid={() => {}}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
