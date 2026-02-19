import React from 'react';
import { Link } from 'react-router-dom';
import logo from '../assets/logo.png';

function Navbar() {
    return (
        <nav className="fixed top-0 left-0 w-full z-50 bg-white border-b border-gray-200 py-4 shadow-sm">
            <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
                {/* Left - Navigation Links */}
                <div className="flex space-x-6 flex-1">
                    <Link
                        to="/"
                        className="text-gray-800 hover:text-blue-600 transition duration-300 font-medium"
                        style={{ fontFamily: 'Oxanium' }}
                    >
                        Home
                    </Link>
                    <a
                        href="https://gitlab.computing.dcu.ie/ahmeda8/2026-csc1049-aahmed-busbuster"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-gray-800 hover:text-blue-600 transition duration-300 font-medium"
                        style={{ fontFamily: 'Oxanium' }}
                    >
                        GitHub
                    </a>
                </div>

                {/* Center - Logo */}
                <div className="text-center flex-none">
                    <Link to="/">
                        <img src={logo} alt="BusBuster" className="h-10 w-auto" />
                    </Link>
                </div>

                {/* Right - Author */}
                <div className="text-sm text-gray-500 flex-1 text-right" style={{ fontFamily: 'Oxanium' }}>
                    Ally Ahmed & Abdullah Albadry
                </div>
            </div>
        </nav>
    );
}

export default Navbar;
