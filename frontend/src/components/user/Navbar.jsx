import React, { useContext, useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ThemeContext } from './Context/ThemeContext';
import { SearchContext } from './Context/SearchContext';
import './Navbar.css';

const routePrefetchers = {
  '/user/dashboard': () => import('./HomePage'),
  '/user/dashboard/weatherModal': () => import('./WeatherPage'),
  '/user/dashboard/categorynewspage': () => import('./CategoryNewsPage'),
  '/user/dashboard/review': () => import('./ReviewForm'),
  '/user/dashboard/subscriptionpage': () => import('./SubscriptionPage'),
};

const prefetchedRoutes = new Set();

const prefetchRoute = (to) => {
  const path = to.split('?')[0];
  const loader = routePrefetchers[path];
  if (!loader || prefetchedRoutes.has(path)) return;

  prefetchedRoutes.add(path);
  loader().catch((error) => {
    prefetchedRoutes.delete(path);
    console.warn(`Unable to prefetch ${path}`, error);
  });
};

const NavLink = ({ to, children, className, onNavigate }) => (
  <Link
    to={to}
    className={className}
    onPointerEnter={() => prefetchRoute(to)}
    onFocus={() => prefetchRoute(to)}
    onClick={(event) => onNavigate?.(event)}
  >
    {children}
  </Link>
);

const Navbar = () => {
  const { darkMode, toggleTheme } = useContext(ThemeContext);
  const { keyword, setKeyword, handleSearch } = useContext(SearchContext);
  const [showMenu, setShowMenu] = useState(false);
  const [showCategories, setShowCategories] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setShowMenu(false);
    setShowCategories(false);
  }, [location.pathname, location.search]);

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  const closeMenu = () => setShowMenu(false);

  const states = [
    "Bihar", "Chhattisgarh", "Delhi", "Gujarat", "Haryana", "Himachal Pradesh", "Jammu Kashmir", "Jharkhand",
    "Madhya Pradesh", "Maharashtra", "Odisha", "Punjab", "Rajasthan", "Uttar Pradesh", "Uttarakhand", "West Bengal"
  ];

  const categories = [
    "Religion", "LifeStyle", "Election", "Sports", "Quiz", "Facts", "Weather News", "Articles", "Editorial"
  ];

  return (
    <>
      {/* Backdrop overlay for sidebar */}
      {showMenu && (
        <div
          onClick={() => setShowMenu(false)}
          className="fixed inset-0 bg-black bg-opacity-50 z-40 sm:hidden"
        />
      )}

      <nav className="navbar bg-gray-900 border-b border-gray-800 py-4 px-5 sm:px-10 flex flex-col sm:flex-row items-center justify-between w-full relative z-50">
        {/* Logo and Hamburger */}
        <div className="flex justify-between items-center w-full sm:w-auto">
          <div className="logo flex items-center text-2xl font-bold text-white">
            <svg className="w-7 h-7 mr-2 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9 9 0 100-18 9 9 0 000 18zm0 0c2.21 0 4-4.03 4-9s-1.79-9-4-9-4 4.03-4 9 1.79 9 4 9zM3.6 9h16.8M3.6 15h16.8" />
            </svg>
            <span className="logo-font tracking-tight">News</span>
            <span className="logo-font text-accent ml-1">Alpha</span>
          </div>

          <button
            onClick={() => setShowMenu(true)}
            className="sm:hidden text-gray-200 focus:outline-none text-2xl"
          >
            <i className="fas fa-bars"></i>
          </button>
        </div>

        {/* Desktop Menu */}
      <ul className="hidden sm:flex flex-row space-x-6 text-sm sm:text-base font-medium text-gray-200 items-center">

          <li><NavLink to="/user/dashboard" onNavigate={closeMenu} className="hover:text-accent underline-offset-4 hover:underline transition-all">Home</NavLink></li>
          <li><NavLink to="/user/dashboard/weatherModal" onNavigate={closeMenu} className="hover:text-accent underline-offset-4 hover:underline transition-all">Weather</NavLink></li>

          {/* Local News Dropdown */}
          <li className="relative group">
            <button className="hover:text-accent flex items-center">
              Local News
              <svg className="ml-1 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
              </svg>
            </button>
            <div className="dropdown absolute z-20 bg-gray-900 border border-gray-700 rounded-sm grid grid-cols-2 gap-y-1 gap-x-6 p-3 mt-2 min-w-[400px] max-h-[400px] overflow-y-auto hidden group-hover:grid group-focus-within:grid sm:left-1/2 sm:-translate-x-1/2">
              {states.map((state) => (
                <NavLink key={state} to={`/user/dashboard/categorynewspage?state=${encodeURIComponent(state)}`} onNavigate={closeMenu}
                  className="block px-3 py-1.5 hover:bg-gray-800 text-sm rounded-md transition-all">
                  {state}
                </NavLink>
              ))}
            </div>
          </li>

          {/* Categories Dropdown with hover delay */}
          <li className="relative" onMouseEnter={() => setShowCategories(true)} onMouseLeave={() => setShowCategories(false)}>
            <button className="hover:text-accent flex items-center">
              Categories
              <svg className="ml-1 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
              </svg>
            </button>
            {showCategories && (
              <div className="dropdown bg-gray-900 border border-gray-700 rounded-sm absolute z-20 top-full mt-2 min-w-[200px]">
                {categories.map((cat) => (
                  <NavLink key={cat} to={`/user/dashboard/categorynewspage?category=${encodeURIComponent(cat)}`} onNavigate={closeMenu}
                    className="block px-4 py-2 hover:bg-gray-800 text-sm rounded-md transition-all">
                    {cat}
                  </NavLink>
                ))}
              </div>
            )}
          </li>

          {/* Search */}
          <li>
            <div className="navbar-searchbox">
              <input
                type="text"
                value={keyword}
                onChange={(e) => setKeyword(e.target.value)}
                onKeyDown={handleKeyPress}
                placeholder="Search news, topics, authors..."
                autoComplete="off"
              />
              <i
                onClick={handleSearch}
                className="fa fa-search"
                title="Search"
              />
            </div>
          </li>

          <li><NavLink to="/user/dashboard/review" onNavigate={closeMenu} className="hover:text-accent underline-offset-4 hover:underline transition-all">Review</NavLink></li>

          <li>
            <NavLink to="/user/dashboard/subscriptionpage" onNavigate={closeMenu} className="bg-accent text-white py-1.5 px-5 rounded-sm font-semibold hover:bg-accent-dark transition-all">
              Subscribe
            </NavLink>
          </li>

          <li>
            <button onClick={toggleTheme} className="text-gray-300 hover:text-accent transition-all text-xl px-2" title="Toggle theme">
              {darkMode ? <i className="fas fa-sun"></i> : <i className="fas fa-moon"></i>}
            </button>
          </li>

          {/* Profile */}
          <li className="relative group">
            {/* Profile dropdown removed for user: no login/logout/register/settings */}
          </li>
        </ul>

        {/* Sidebar for mobile */}
        <div
          className={`fixed top-0 right-0 h-full w-64 bg-gray-900 border-l border-gray-800 z-50 p-6 transform transition-transform duration-300 ease-in-out sm:hidden ${
            showMenu ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          <button
            onClick={() => setShowMenu(false)}
            className="absolute top-4 right-4 text-gray-300 text-xl focus:outline-none"
          >
            <i className="fas fa-times"></i>
          </button>

          <ul className="flex flex-col space-y-4 mt-10 text-gray-100 text-base font-semibold">
            <li><NavLink to="/user/dashboard" onNavigate={closeMenu} className="hover:text-accent">Home</NavLink></li>
            <li><NavLink to="/user/dashboard/weatherModal" onNavigate={closeMenu} className="hover:text-accent">Weather</NavLink></li>

            {/* Local News */}
            <li>
              <details className="group">
                <summary className="cursor-pointer hover:text-accent">Local News</summary>
                <div className="ml-4 mt-2 space-y-1 text-sm">
                  {states.map(state => (
                    <NavLink key={state} to={`/user/dashboard/categorynewspage?state=${encodeURIComponent(state)}`} onNavigate={closeMenu} className="block hover:text-accent">
                      {state}
                    </NavLink>
                  ))}
                </div>
              </details>
            </li>

            {/* Categories */}
            <li>
              <details className="group">
                <summary className="cursor-pointer hover:text-accent">Categories</summary>
                <div className="ml-4 mt-2 space-y-1 text-sm">
                  {categories.map(cat => (
                    <NavLink key={cat} to={`/user/dashboard/categorynewspage?category=${encodeURIComponent(cat)}`} onNavigate={closeMenu} className="block hover:text-accent">
                      {cat}
                    </NavLink>
                  ))}
                </div>
              </details>
            </li>

            {/* Search */}
            <li>
              <div className="navbar-searchbox">
                <input
                  type="text"
                  value={keyword}
                  onChange={(e) => setKeyword(e.target.value)}
                  onKeyDown={handleKeyPress}
                  placeholder="Search news, topics, authors..."
                  autoComplete="off"
                />
                <i
                  onClick={handleSearch}
                  className="fa fa-search"
                  title="Search"
                />
              </div>
            </li>

            <li><NavLink to="/user/dashboard/review" onNavigate={closeMenu} className="hover:text-accent">Review</NavLink></li>

            <li>
              <NavLink to="/user/dashboard/subscriptionpage" onNavigate={closeMenu} className="bg-accent text-white py-2 px-4 rounded-sm hover:bg-accent-dark transition">
                Subscribe
              </NavLink>
            </li>

            <li>
              <button onClick={toggleTheme} className="text-gray-300 hover:text-accent">
                {darkMode ? <i className="fas fa-sun"></i> : <i className="fas fa-moon"></i>}
              </button>
            </li>

            {/* Profile */}
            {/* Profile dropdown removed for user: no login/logout/register/settings */}
          </ul>
        </div>
      </nav>
    </>
  );
};

export default Navbar;
