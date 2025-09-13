import React from 'react';

const ServiceCart = ({ number, title, description, color }) => {
  return (
    <div className="bg-[#111] text-white p-6 rounded-lg shadow-md hover:scale-105 hover:border hover:border-white transition duration-300">
      <h2 className="text-3xl font-bold mb-2" style={{ color }}>
        {number}. {title}
      </h2>
      <p className="text-sm mb-4">{description}</p>
      <a href="#" className="text-blue-400 underline text-sm">Read More</a>
    </div>
  );
};

export default ServiceCart;