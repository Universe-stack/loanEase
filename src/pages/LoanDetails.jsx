import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Loans as mockLoans } from "../data/loans"; // adjust path
import { FiArrowLeft } from "react-icons/fi";
import { toast } from "react-hot-toast";
import { seedAvailableLoansIfEmpty, getAvailableLoans, addAcceptedLoan } from "../utils/storage";

const LoanDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [loan, setLoan] = useState(null);
  const [agree, setAgree] = useState(false);

  useEffect(() => {
    // Ensure available loans are seeded
    seedAvailableLoansIfEmpty(mockLoans);
    const storedLoans = getAvailableLoans();
    const foundLoan = storedLoans.find((item) => Number(item.id) === Number(id));
    setLoan(foundLoan);
  }, [id]);

  const handleConfirm = () => {
    if (!agree) {
      toast.error("Please agree to automatic debit before confirming.");
      return;
    }

    addAcceptedLoan(loan);
    toast.success("Loan request confirmed successfully!", {
      duration: 4000,
      icon: '✅',
    });
    // Navigate to MyLoans after a short delay
    setTimeout(() => {
      navigate('/my-loans');
    }, 1500);
  };

  if (!loan) {
    return (
      <div className="p-6">
        <p className="text-gray-500">Loading loan details...</p>
      </div>
    );
  }

  const totalRepayment =
    loan.amount + (loan.amount * loan.interestRate * loan.tenure) / (12 * 100);
  const interest = totalRepayment - loan.amount;

  return (
    <div className="p-6">
      {/* Back Button */}
      <button
        onClick={() => navigate(-1)}
        className="flex items-center text-[#6B3EFF] hover:underline mb-4"
      >
        <FiArrowLeft className="mr-2" /> Back to Dashboard
      </button>

      {/* Top Card */}
      <div className="bg-white rounded-2xl shadow-sm p-6 flex flex-col md:flex-row justify-between items-start md:items-center border border-gray-100">
        <div>
          <h2 className="text-xl font-semibold text-gray-800">
            {loan.loanType}
          </h2>
          <p className="text-sm text-gray-500 mt-1">
            Loan ID: <span className="font-mono">{loan.id}</span>
          </p>
        </div>
        <div className="flex flex-col md:flex-row items-start md:items-center gap-6 mt-4 md:mt-0">
          <div className="text-center">
            <p className="text-gray-500 text-sm">Loan Amount</p>
            <p className="text-xl font-semibold text-gray-800">
              ₦{loan.amount.toLocaleString()}
            </p>
          </div>
          <div className="text-center">
            <p className="text-gray-500 text-sm">Interest Rate</p>
            <p className="text-xl font-semibold text-gray-800">
              {loan.interestRate}%
            </p>
          </div>
          <div className="text-center">
            <p className="text-gray-500 text-sm">Tenure</p>
            <p className="text-xl font-semibold text-gray-800">
              {loan.tenure} months
            </p>
          </div>
          <div className="text-center">
            <p className="text-gray-500 text-sm">Repayment Date</p>
            <p className="text-xl font-semibold text-gray-800">
              {loan.repaymentDate}
            </p>
          </div>
        </div>
      </div>

      {/* Loan Details Card - Required Fields */}
      <div className="mt-8 bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
        <h3 className="text-xl font-semibold text-gray-800 mb-6">
          Complete Loan Details
        </h3>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Left Column - Repayment Details (Required) */}
          <div className="space-y-4">
            <h4 className="font-semibold text-gray-800 text-lg mb-4 border-b pb-2">
              Repayment Information
            </h4>
            <div className="space-y-4">
              <div className="flex justify-between items-center py-2 border-b border-gray-100">
                <span className="text-gray-600 font-medium">Principal Amount:</span>
                <span className="text-lg font-bold text-gray-800">
                  ₦{loan.amount.toLocaleString()}
                </span>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-gray-100">
                <span className="text-gray-600 font-medium">Interest:</span>
                <span className="text-lg font-bold text-gray-800">
                  ₦{interest.toLocaleString(undefined, { maximumFractionDigits: 2 })}
                </span>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-gray-100">
                <span className="text-gray-600 font-medium">Total Repayment Amount:</span>
                <span className="text-xl font-bold text-[#6B3EFF]">
                  ₦{totalRepayment.toLocaleString(undefined, {
                    maximumFractionDigits: 2,
                  })}
                </span>
              </div>
              <div className="flex justify-between items-center py-2">
                <span className="text-gray-600 font-medium">Repayment Date:</span>
                <span className="text-lg font-semibold text-gray-800">
                  {new Date(loan.repaymentDate).toLocaleDateString('en-GB', {
                    day: '2-digit',
                    month: 'long',
                    year: 'numeric'
                  })}
                </span>
              </div>
            </div>
          </div>

          {/* Right Column - Additional Details */}
          <div className="space-y-4">
            <h4 className="font-semibold text-gray-800 text-lg mb-4 border-b pb-2">
              Additional Information
            </h4>
            <div className="space-y-3">
              <div>
                <span className="text-gray-500 text-sm">Description:</span>
                <p className="text-gray-700 mt-1">{loan.description}</p>
              </div>
              <div>
                <span className="text-gray-500 text-sm">Bank Name:</span>
                <p className="text-gray-700 mt-1 font-medium">{loan.bankName}</p>
              </div>
              <div>
                <span className="text-gray-500 text-sm">Account Number:</span>
                <p className="text-gray-700 mt-1 font-mono">{loan.accountNumber}</p>
              </div>
              <div>
                <span className="text-gray-500 text-sm">Interest Rate:</span>
                <p className="text-gray-700 mt-1 font-medium">{loan.interestRate}%</p>
              </div>
              <div>
                <span className="text-gray-500 text-sm">Tenure:</span>
                <p className="text-gray-700 mt-1 font-medium">{loan.tenure} months</p>
              </div>
            </div>
          </div>
        </div>

        {/* Agreement Section */}
        <div className="mt-8 border-t border-gray-200 pt-6">
          <label className="flex items-start space-x-2 cursor-pointer">
            <input
              type="checkbox"
              checked={agree}
              onChange={() => setAgree(!agree)}
              className="mt-1 w-5 h-5 text-[#6B3EFF] border-gray-300 rounded focus:ring-[#6B3EFF]"
            />
            <span className="text-gray-700">
              I agree to automatic debit on the repayment date.
            </span>
          </label>

          <button
            onClick={handleConfirm}
            className={`mt-6 px-6 py-2 rounded-md font-medium text-white transition-all ${
              agree
                ? "bg-primary! hover:bg-[#5831d9]!"
                : "bg-gray-400 cursor-not-allowed"
            }`}
            disabled={!agree}
          >
            Confirm Loan Request
          </button>
        </div>
      </div>
    </div>
  );
};

export default LoanDetails;
