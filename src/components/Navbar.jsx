import { useState } from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-[#fafafa] text-purple-800 px-6 py-3 shadow-md flex items-center justify-between relative">

      {/* Logo */}
      <Link to="/" className="text-2xl font-bold flex items-center">
        <h2 className="mr-2">
          ✒️BeNaam<span className="text-cyan-700">Kahani</span>
        </h2>
      </Link>

      {/* Desktop Links */}
      <div className="hidden md:flex space-x-6 text-sm font-medium">
        <Link to="/" className="hover:text-cyan-700">Home</Link>
        <Link to="/stories" className="hover:text-cyan-700">Stories</Link>
        <Link to="/categories" className="hover:text-cyan-700">Categories</Link>
        <Link to="/share" className="hover:text-white px-3 rounded hover:bg-purple-700">Share Your Story</Link>
        <Link to="/about" className="hover:text-cyan-700">About</Link>
      </div>

      {/* Mobile Hamburger */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="md:hidden flex items-center px-3 py-2 border rounded text-gray-700 border-gray-400 hover:text-cyan-700 hover:border-cyan-700 transition"
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d={isOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"}
          />
        </svg>
      </button>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="absolute top-full left-0 w-full bg-[#fafafa] shadow-md md:hidden flex flex-col items-start px-6 py-4 space-y-2 z-50">
          <Link to="/" className="w-full hover:text-cyan-700" onClick={() => setIsOpen(false)}>Home</Link>
          <Link to="/stories" className="w-full hover:text-cyan-700" onClick={() => setIsOpen(false)}>Stories</Link>
          <Link to="/categories" className="w-full hover:text-cyan-700" onClick={() => setIsOpen(false)}>Categories</Link>
          <Link to="/share" className="w-full hover:text-white px-3 py-1 rounded hover:bg-purple-700" onClick={() => setIsOpen(false)}>Share Your Story</Link>
          <Link to="/about" className="w-full hover:text-cyan-700" onClick={() => setIsOpen(false)}>About</Link>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
