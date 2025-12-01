
import React from 'react';
import { Link } from 'react-router-dom';
import { useTheme } from '../hooks/useTheme';

const Header: React.FC = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm sticky top-0 z-50 border-b border-slate-200/50 dark:border-slate-800/50 transition-colors duration-300">
      <div className="container mx-auto px-4 py-3 flex justify-between items-center">
        <div className="flex items-center space-x-4">
          <Link to="/" className="text-3xl font-extrabold">
            <span className="text-indigo-600 dark:text-indigo-500">ProxeeX</span>
            <span className="text-slate-900 dark:text-white">Zone</span>
          </Link>
        </div>
        <div className="flex items-center space-x-4">
          <button onClick={toggleTheme} aria-label="Toggle theme" className="relative text-lg flex items-center justify-between bg-slate-200 dark:bg-slate-800 p-1 rounded-full w-14 h-8 transition-colors">
            <i className="fas fa-sun text-yellow-500 pl-1"></i>
            <i className="fas fa-moon text-indigo-300 pr-1"></i>
            <span className={`absolute bg-white dark:bg-slate-900 w-6 h-6 rounded-full shadow-md transform transition-transform duration-300 left-1 top-1 ${theme === 'dark' ? 'translate-x-6' : ''}`}></span>
          </button>
          <button className="text-slate-800 dark:text-white text-2xl hidden sm:block">
            <i className="fas fa-search"></i>
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
