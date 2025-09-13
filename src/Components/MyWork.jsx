import React from 'react';
import Work from '../assets/work1.png';

const MyWork = () => {
  return (
    <div id='portfolio' className="flex flex-col mx-36 my-12">
      <h1 className="text-white text-4xl font-bold text-center mb-10">My Latest Work</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mb-7">
        {[...Array(6)].map((_, i) => (
          <img
            key={i}
            src={Work}
            alt={`Work ${i + 1}`}
            className="rounded-lg hover:scale-105 transition-transform duration-300 hover:border-4 hover:border-blue-800"
          />
        ))}
      </div>

      <div className="flex justify-center">
        <div className="w-[15%] rounded-xl cursor-pointer border-2 hover:border-blue-800 transition-transform duration-500 py-3 px-6 text-white text-center">
          Show More
        </div>
      </div>
    </div>
  );
};

export default MyWork;