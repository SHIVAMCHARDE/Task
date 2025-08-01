import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FaBars, FaTimes } from "react-icons/fa";
import beautifullandscape from "../Images/beautifullandscape.png";
import EKAANT from "../Images/EKAANT.png";

export default function SectionOne() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <div
      className="relative bg-cover bg-center min-h-screen"
      style={{ backgroundImage: `url(${beautifullandscape})` }}
    >
      {/* Navbar */}
      <nav className="top-4 fixed left-0 w-full bg-[#FFFFFF] backdrop-blur-md shadow-md z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16 md:h-[80px]">
            {/* Logo */}
            <div className="flex-shrink-0">
              <img
                className="h-10 md:h-[70px] object-contain"
                src={EKAANT}
                alt="Ekaant"
              />
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex space-x-6 lg:space-x-10">
              <Link to="/" className="text-black font-semibold text-sm md:text-base hover:text-green-700">HOME</Link>
              <Link to="/amenities" className="text-black font-semibold text-sm md:text-base hover:text-green-700">AMENITIES</Link>
              <Link to="/gallery" className="text-black font-semibold text-sm md:text-base hover:text-green-700">PHOTO GALLERY</Link>
              <Link to="/contact" className="text-black font-semibold text-sm md:text-base hover:text-green-700">CONTACT US</Link>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden">
              <button
                type="button"
                className="text-gray-700 hover:text-green-700 focus:outline-none text-2xl"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              >
                {isMobileMenuOpen ? <FaTimes /> : <FaBars />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden h-[400px] flex flex-col gap-9 items-center justify-center px-4 pb-4 space-y-2 bg-white">
            <Link to="/" onClick={() => setIsMobileMenuOpen(false)} className="block text-gray-700 hover:text-green-700">HOME</Link>
            <Link to="/amenities" onClick={() => setIsMobileMenuOpen(false)} className="block text-gray-700 hover:text-green-700">AMENITIES</Link>
            <Link to="/gallery" onClick={() => setIsMobileMenuOpen(false)} className="block text-gray-700 hover:text-green-700">PHOTO GALLERY</Link>
            <Link to="/contact" onClick={() => setIsMobileMenuOpen(false)} className="block text-gray-700 hover:text-green-700">CONTACT US</Link>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <div className="absolute bottom-0 w-full py-10 md:py-20 text-center px-4 ">
        <h1 className="text-xl sm:text-2xl md:text-4xl font-bold text-white leading-snug max-w-4xl mx-auto">
          WELCOME TO EKAANT—AGRO TOURISM RETREAT NEAR BOR TIGER RESERVE, MAHARASHTRA
        </h1>
        <p className="mt-4 text-white text-sm md:text-lg drop-shadow-md">
          Where Silence Heals, And Nature Whispers...
        </p>
      </div>
    </div>
  );
}
