import React from 'react';
import { Card, Badge, Button } from '../../Components/UI/index';
import { FiDollarSign, FiClock, FiPercent, FiCalendar } from 'react-icons/fi';

const LoanCard = ({ loan, onViewDetails, onMarkPaid }) => {
  const statusVariants = {
    'Available': 'success',
    'Pending': 'warning',
    'Approved': 'info',
    'Rejected': 'danger',
    'Paid': 'secondary'
  };

  return (
    <Card hover className="flex flex-col h-full">
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1 min-w-0">
          <h3 className="text-lg font-semibold text-[#121212] truncate">
            {loan.loanType}
          </h3>
          {loan.description && (
        <p className="text-xs text-[#64748B] mt-3 line-clamp-2">
          {loan.description}
        </p>
      )}
        </div>
        <Badge variant={statusVariants[loan.status] || 'default'} size="sm">
          {loan.status}
        </Badge>
      </div>

      <div className="space-y-3 flex-1">
        <div className="flex justify-between items-center">
          <span className="text-sm text-[#64748B] flex items-center">
            <FiDollarSign className="w-4 h-4 mr-1" />
            Amount:
          </span>
          <span className="font-semibold text-[#121212]">
            ₦{loan.amount.toLocaleString()}
          </span>
        </div>

        <div className="flex justify-between items-center">
          <span className="text-sm text-[#64748B] flex items-center">
            <FiPercent className="w-4 h-4 mr-1" />
            Interest Rate:
          </span>
          <span className="font-semibold text-[#121212]">{loan.interestRate}%</span>
        </div>

        <div className="flex justify-between items-center">
          <span className="text-sm text-[#64748B] flex items-center">
            <FiClock className="w-4 h-4 mr-1" />
            Tenure:
          </span>
          <span className="font-semibold text-[#121212]">{loan.tenure} months</span>
        </div>

        <div className="flex justify-between items-center">
          <span className="text-sm text-[#64748B] flex items-center">
            <FiCalendar className="w-4 h-4 mr-1" />
            Repayment:
          </span>
          <span className="font-semibold text-[#121212]">
            {new Date(loan.repaymentDate).toLocaleDateString('en-GB', {
              day: '2-digit',
              month: 'short',
              year: 'numeric'
            })}
          </span>
        </div>
      </div>

      

      <div className="mt-4 flex flex-col gap-2">
        {loan.status !== 'Paid' && (
          <Button
            variant="primary"
            fullWidth
            onClick={() => onViewDetails(loan)}
            className='bg-[#121212]!'
          >
            View Details
          </Button>
        )}

        {loan.status === 'Pending' && (
          <Button
            variant="secondary"
            fullWidth
            onClick={() => onMarkPaid(loan.id)}
          >
            Mark as Paid
          </Button>
        )}
      </div>
    </Card>
  );
};

export default LoanCard;
