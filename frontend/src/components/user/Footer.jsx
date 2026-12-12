import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white px-4 sm:px-6 py-8 border-t border-gray-800">
      <div className="max-w-[1200px] mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 pb-6">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <svg className="w-5 h-5 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
              </svg>
              <h3 className="text-base font-bold">NewsAlpha</h3>
            </div>
            <p className="text-sm leading-relaxed text-gray-400">Trusted breaking news, latest headlines and live updates from India and around the world.</p>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-wide mb-3">Explore</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><Link to="/" className="hover:text-accent transition-colors">Home</Link></li>
              <li><Link to="/user/dashboard/about" className="hover:text-accent transition-colors">About Us</Link></li>
              <li><Link to="/user/dashboard/review" className="hover:text-accent transition-colors">Review</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-wide mb-3">Support</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><Link to="/user/dashboard/help" className="hover:text-accent transition-colors">Help Center</Link></li>
              <li><a href="mailto:contact@newsalpha.com" className="hover:text-accent transition-colors">contact@newsalpha.com</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-wide mb-3">Legal</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><Link to="/user/dashboard/privacy-policy" className="hover:text-accent transition-colors">Privacy Policy</Link></li>
              <li><Link to="/user/dashboard/terms" className="hover:text-accent transition-colors">Terms of Service</Link></li>
              <li><Link to="/user/dashboard/cookie-policy" className="hover:text-accent transition-colors">Cookie Policy</Link></li>
              <li><Link to="/user/dashboard/disclaimer" className="hover:text-accent transition-colors">Disclaimer</Link></li>
            </ul>
          </div>
        </div>

        <div className="pt-4 border-t border-gray-800 text-xs text-gray-500">
          © 2026 NewsAlpha.com. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
