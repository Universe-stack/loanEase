import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { Table, Card, Badge, Button, Spinner } from '../Components/UI/index';
import { getAcceptedLoans, saveAcceptedLoans } from '../utils/storage';

export default function MyLoans() {
  const [loans, setLoans] = useState([]);
  const [loading, setLoading] = useState(true);
  const location = useLocation();

  // Function to load accepted loans
  const loadAcceptedLoans = () => {
    setLoading(true);
    const data = getAcceptedLoans();
    // Only show loans that were actually accepted by the user (no seed data)
    // Ensure we have a valid array, default to empty array
    const acceptedLoans = Array.isArray(data) ? data : [];
    setLoans(acceptedLoans);
    setLoading(false);
  };

  // Load loans when component mounts or when navigating to this page
  useEffect(() => {
    loadAcceptedLoans();
  }, [location.pathname]); // Refresh when navigating to this page

  const handleMarkPaid = useCallback((loanId) => {
    setLoans((prev) => {
      const updated = prev.map((loan) =>
        Number(loan.id) === Number(loanId) ? { ...loan, status: 'Paid' } : loan
      );
      saveAcceptedLoans(updated);
      return updated;
    });
  }, []);

  const columns = useMemo(() => [
    { header: 'Loan Type', accessor: 'loanType' },
    { header: 'Amount', accessor: 'amount', render: (row) => `₦${row.amount.toLocaleString()}` },
    { 
      header: 'Repayment Date', 
      accessor: 'repaymentDate',
      render: (row) => new Date(row.repaymentDate).toLocaleDateString('en-GB', {
        day: '2-digit',
        month: 'short',
        year: 'numeric'
      })
    },
    {
      header: 'Status',
      accessor: 'status',
      render: (row) => (
        <Badge variant={row.status === 'Paid' ? 'success' : 'warning'} size="sm">
          {row.status}
        </Badge>
      ),
    },
    {
      header: 'Actions',
      accessor: 'actions',
      render: (row) => (
        <Button
          variant={row.status === 'Paid' ? 'ghost' : 'secondary'}
          size="sm"
          disabled={row.status === 'Paid'}
          onClick={(e) => {
            e.stopPropagation();
            handleMarkPaid(row.id);
          }}
        >
          {row.status === 'Paid' ? 'Paid' : 'Mark as Paid'}
        </Button>
      ),
    },
  ], [handleMarkPaid]);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center h-96">
        <Spinner size="lg" />
        <p className="mt-4 text-text-light">Loading your loans...</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-[2rem]! font-bold text-text-dark">My Loans</h1>
        <Badge variant="purple">{loans.length} total</Badge>
      </div>

      {loans.length === 0 ? (
        <Card className="text-center py-12">
          <h3 className="text-xl font-semibold text-text-dark mb-2">
            No accepted loans yet
          </h3>
          <p className="text-text-light">
            Go to the dashboard to request a loan.
          </p>
        </Card>
      ) : (
        <Card>
          <Table columns={columns} data={loans} />
        </Card>
      )}
    </div>
  );
}

