import React from "react";

const Filter = ({ onTitleChange, onRatingChange }) => {
  return (
    <div className="space-y-4 sm:space-y-0 sm:flex sm:space-x-4">
      <input
        type="text"
        placeholder="Filter by title..."
        onChange={(e) => onTitleChange(e.target.value)}
        className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
      <select
        onChange={(e) => onRatingChange(e.target.value)}
        className="w-full sm:w-auto px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
      >
        <option value="">Filter by rating</option>
        <option value="1">1+ ⭐</option>
        <option value="2">2+ ⭐⭐</option>
        <option value="3">3+ ⭐⭐⭐</option>
        <option value="4">4+ ⭐⭐⭐⭐</option>
        <option value="5">5 ⭐⭐⭐⭐⭐</option>
      </select>
    </div>
  );
};

export default Filter;
