import React, { useContext } from 'react';
import { ThemeContext } from './Context/ThemeContext';

const AboutUs = () => {
  const { darkMode } = useContext(ThemeContext);
  return (
    <div className={`min-h-screen flex items-center justify-center px-4 py-8 ${darkMode ? 'bg-gray-900' : 'bg-white'}`}>
      <div className={`max-w-3xl w-full p-6 sm:p-8 border ${darkMode ? 'bg-gray-900 border-gray-700' : 'bg-white border-gray-200'}`}>
        <div className="mb-6 text-center">
          <h1 className="text-gray-900 dark:text-white text-3xl font-bold mb-3">About NewsAlpha</h1>
          <p className={`text-lg font-medium ${darkMode ? 'text-gray-200' : 'text-gray-700'}`}>Your trusted source for the latest news, insights, and stories from around the world.</p>
        </div>
        <div className={`space-y-6 text-base font-light ${darkMode ? 'text-gray-100' : 'text-gray-800'}`}>
          <p>
            <span className="font-semibold text-accent">NewsAlpha</span> is dedicated to delivering accurate, timely, and engaging news to our readers. Our team of passionate journalists and editors work around the clock to bring you breaking headlines, in-depth analysis, and inspiring human stories.
          </p>
          <p>
            We believe in the power of information to shape opinions, drive change, and connect communities. Our platform covers a wide range of topics including politics, sports, entertainment, technology, lifestyle, and more.
          </p>
          <p>
            <span className="font-semibold text-accent">Why choose NewsAlpha?</span>
            <ul className="list-disc ml-6 mt-2">
              <li>Real-time updates and live coverage</li>
              <li>Expert opinions and editorial insights</li>
              <li>User-friendly experience with modern design</li>
              <li>Commitment to truth, transparency, and ethics</li>
            </ul>
          </p>
          <p>
            <span className="font-semibold text-accent">Join our community</span> and stay informed with NewsAlpha. We value your feedback and strive to improve every day. Thank you for making us your go-to news destination!
          </p>
        </div>
        <div className="mt-6 text-center">
          <a href="mailto:contact@newsalpha.com" className="inline-block px-5 py-2 bg-accent hover:bg-accent-dark text-white font-bold rounded-sm">Contact: contact@newsalpha.com</a>
        </div>
      </div>
    </div>
  );
};

export default AboutUs;
