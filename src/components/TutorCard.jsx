import React from 'react';

const TutorCard = ({ name, subject, rating, rate, onBook }) => {
  return (
    <div className="border rounded-lg p-4 shadow-sm hover:shadow-md transition">
      <div className="flex justify-between items-center mb-2">
        <h3 className="text-lg font-bold text-gray-800">{name}</h3>
        <span className="text-sm bg-yellow-100 text-yellow-800 px-2 py-1 rounded">
          ⭐ {rating}
        </span>
      </div>
      <p className="text-sm text-gray-600 mb-3">Subject: <strong>{subject}</strong></p>
      <div className="flex justify-between items-center">
        <span className="text-blue-600 font-semibold">₱{rate}/hr</span>
        <button 
          onClick={onBook}
          className="bg-blue-600 text-white px-4 py-1.5 rounded text-sm hover:bg-blue-700"
        >
          Book Session
        </button>
      </div>
    </div>
  );
};

export default TutorCard;
