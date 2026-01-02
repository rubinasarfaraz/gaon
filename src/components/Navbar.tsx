import Link from 'next/link';
import React from 'react';

const Navbar = () => {
  return (
    <nav className="fixed top-0 w-full bg-gray-100 backdrop-blur-md py-6 z-50">
      <div className="flex justify-center gap-6">
        {/* Home Button */}
        <Link href="/home">
          <button className="bg-black text-white px-6 py-2 rounded-full hover:bg-gray-800 transition">
            Home
          </button>
        </Link>

        {/* About Button */}
        <Link href="/about">
          <button className="bg-black text-white px-6 py-2 rounded-full hover:bg-gray-800 transition">
            About
          </button>
        </Link>

        {/* Contact Button */}
        <Link href="/contact">
          <button className="bg-black text-white px-6 py-2 rounded-full hover:bg-gray-800 transition">
            Contact
          </button>
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;
