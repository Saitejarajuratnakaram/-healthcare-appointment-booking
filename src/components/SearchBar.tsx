import React, { useState } from 'react';
import { validateSearchTerm } from '../utils/validation';

interface SearchBarProps {
  searchTerm: string;
  onSearchChange: (value: string) => void;
}

const SearchBar: React.FC<SearchBarProps> = ({ searchTerm, onSearchChange }) => {
  const [searchError, setSearchError] = useState('');

  const handleSearchChange = (value: string) => {
    const validation = validateSearchTerm(value);
    
    if (!validation.isValid) {
      setSearchError(validation.message);
      return; // Don't update search term if invalid
    }
    
    setSearchError('');
    onSearchChange(value);
  };

  return (
    <div className="w-full max-w-md mx-auto mb-8">
      <div className="relative">
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          <svg
            className="h-5 w-5 text-gray-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
        </div>
        <input
          type="text"
          className={`block w-full pl-10 pr-3 py-2 border rounded-md leading-5 bg-white placeholder-gray-500 focus:outline-none focus:placeholder-gray-400 focus:ring-1 focus:ring-primary-500 focus:border-primary-500 sm:text-sm ${
            searchError ? 'border-red-500' : 'border-gray-300'
          }`}
          placeholder="Search doctors by name or specialization..."
          value={searchTerm}
          onChange={(e) => handleSearchChange(e.target.value)}
          maxLength={100}
        />
        {searchError && (
          <p className="mt-1 text-sm text-red-600">{searchError}</p>
        )}
      </div>
    </div>
  );
};

export default SearchBar; 