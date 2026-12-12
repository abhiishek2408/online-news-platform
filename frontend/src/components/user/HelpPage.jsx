import React, { useContext } from 'react';
import { ThemeContext } from './Context/ThemeContext';

const HelpPage = () => {
  const { darkMode } = useContext(ThemeContext);
  return (
    <div className={`min-h-screen flex items-center justify-center px-4 py-8 ${darkMode ? 'bg-gray-900' : 'bg-white'}`}>
      <div className={`max-w-2xl w-full p-6 sm:p-8 border ${darkMode ? 'bg-gray-900 border-gray-700' : 'bg-white border-gray-200'}`}>
        <div className="mb-6 text-center">
          <h1 className="text-gray-900 dark:text-white text-3xl font-bold mb-3">Help Center</h1>
          <p className={`text-base font-medium ${darkMode ? 'text-gray-200' : 'text-gray-700'}`}>Find answers to common questions and get support for NewsAlpha.</p>
        </div>
        <div className={`space-y-6 text-base font-light ${darkMode ? 'text-gray-100' : 'text-gray-800'}`}>
          <div>
            <h2 className="text-lg font-semibold mb-2 text-accent">Frequently Asked Questions</h2>
            <ul className="list-disc ml-6">
              <li>How do I subscribe to NewsAlpha updates?</li>
              <li>Where can I find the latest headlines?</li>
              <li>How do I contact support?</li>
              <li>How do I change my theme?</li>
              <li>How do I submit feedback or report a problem?</li>
            </ul>
          </div>
          <div>
            <h2 className="text-lg font-semibold mb-2 text-accent">Contact Support</h2>
            <p>If you need further assistance, please email us at <span className="font-semibold">support@newsalpha.com</span> or use the contact form on our About Us page.</p>
          </div>
        </div>
        <div className="mt-6 text-center">
          <a href="mailto:support@newsalpha.com" className="inline-block px-5 py-2 bg-accent hover:bg-accent-dark text-white font-bold rounded-sm">Email support</a>
        </div>
      </div>
    </div>
  );
};

export default HelpPage;
