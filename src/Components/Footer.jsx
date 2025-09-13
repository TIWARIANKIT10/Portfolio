import React from 'react';
import Input from './Input';
import Img  from '../assets/logo.png'

const Footer = () => {
  return (
    <footer id='footer' className="bg-black text-white py-10 px-6 lg:px-36">
      {/* Top Section */}
      <div className="flex flex-col lg:flex-row justify-between items-start gap-10 mb-10 items-center">
        {/* Bio Section */}
        <div className="flex flex-col gap-4 max-w-md">
          <img src={Img} alt="Logo" className="w-28 h-28 object-contain" />
          <p className="text-gray-400">
            I’m a frontend developer from the USA with 1 year of experience at companies like ICT Lab.
          </p>
        </div>

        {/* Input Section */}
        <div className="w-full lg:w-1/2">
          <Input />
        </div>
      </div>

      {/* Bottom Section */}
      <div className="flex flex-col lg:flex-row justify-between items-center border-t border-gray-700 pt-6 text-sm text-gray-500">
        <div>© { new Date(Date.now()).getFullYear()} Ankit Tiwari. All rights reserved.</div>
        <ul className="flex gap-6 mt-4 lg:mt-0">
          <li className="hover:text-white cursor-pointer">Terms of Service</li>
          <li className="hover:text-white cursor-pointer">Privacy Policy</li>
          <li className="hover:text-white cursor-pointer">Connect with me</li>
        </ul>
      </div>
    </footer>
  );
};

export default Footer;