import React from 'react';

interface ValidationSummaryProps {
  errors: Record<string, string>;
  isVisible: boolean;
}

const ValidationSummary: React.FC<ValidationSummaryProps> = ({ errors, isVisible }) => {
  if (!isVisible || Object.keys(errors).length === 0) {
    return null;
  }

  const errorMessages = Object.values(errors).filter(message => message.length > 0);

  if (errorMessages.length === 0) {
    return null;
  }

  return (
    <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-md">
      <div className="flex items-center mb-2">
        <svg className="w-5 h-5 text-red-400 mr-2" fill="currentColor" viewBox="0 0 20 20">
          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
        </svg>
        <h3 className="text-sm font-medium text-red-800">
          Please fix the following errors:
        </h3>
      </div>
      <ul className="list-disc list-inside space-y-1">
        {errorMessages.map((message, index) => (
          <li key={index} className="text-sm text-red-700">
            {message}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ValidationSummary; 