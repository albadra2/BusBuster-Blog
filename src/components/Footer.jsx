import React from 'react';
import { FaGithub, FaAndroid } from 'react-icons/fa';

function Footer() {
    return (
        <footer className="bg-gray-900 text-gray-300 py-6 flex flex-col items-center justify-center w-full">
            <div className="flex space-x-6 mb-3">
                <a
                    href="https://gitlab.computing.dcu.ie/ahmeda8/2026-csc1049-aahmed-busbuster"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-3xl hover:text-white transition-colors duration-300"
                    aria-label="GitHub"
                >
                    <FaGithub />
                </a>
                <a
                    href="https://developer.android.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-3xl hover:text-green-400 transition-colors duration-300"
                    aria-label="Android"
                >
                    <FaAndroid />
                </a>
            </div>
            <p className="text-sm text-gray-500">
                &copy; {new Date().getFullYear()} BusBuster Development Blog. Built with React + Vite.
            </p>
        </footer>
    );
}

export default Footer;
