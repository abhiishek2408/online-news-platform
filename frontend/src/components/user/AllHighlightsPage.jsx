import React, { useEffect, useState } from 'react';
import { ThemeContext } from './Context/ThemeContext';
import RecentHeadlines from './TopRecentHeadlines';

const AllHighlightsPage = () => {
  const [highlights, setHighlights] = useState([]);
  const { darkMode } = React.useContext(ThemeContext);

  useEffect(() => {
    const loadAllHighlights = async () => {
      try {
        const res = await fetch("https://online-news-platform-backend.onrender.com/api/all-highlights");
        const data = await res.json();
        setHighlights(data);
      } catch (err) {
        console.error("Error loading all highlights:", err);
      }
    };
    loadAllHighlights();
  }, []);

  return (
    <div className={`min-h-screen px-4 py-8 font-inter transition-colors duration-300 ${darkMode ? 'bg-gray-900' : 'bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50'}` }>
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-8 min-h-screen">
        {/* Main content */}
        <div className={`w-full md:w-[72%] flex flex-col p-8 rounded-3xl border shadow-xl transition-colors duration-300 ${darkMode ? 'bg-gray-900 border-purple-800' : 'bg-white border-purple-100'}` }>
          <h2 className="text-gray-900 dark:text-white text-2xl font-bold mb-6 flex items-center gap-2 tracking-tight">
            <svg className="w-6 h-6 text-accent flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v18m9-9H3m15.364-6.364l-12.728 12.728M18.364 18.364L5.636 5.636" />
            </svg>
            All Highlight News
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {highlights.length === 0 ? (
              <p className={`text-sm col-span-full ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>No highlights found.</p>
            ) : (
              highlights.map((highlight) => (
                <a
                  key={highlight._id}
                  href={`/user/dashboard/articleviewpage?id=${highlight._id}`}
                  className={`group rounded-2xl shadow-md border transition-all duration-200 flex flex-col overflow-hidden hover:-translate-y-1 hover:shadow-2xl ${darkMode ? 'bg-gray-800 border-purple-800' : 'bg-white border-gray-100'}`}
                >
                  <div className="h-48 overflow-hidden relative">
                    <img
                      src={highlight.image}
                      alt={highlight.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      style={{ animation: 'fadeIn 1s forwards' }}
                    />
                    <span className="absolute top-2 left-2 bg-accent text-white text-xs px-2 py-0.5 font-semibold">Highlight</span>
                  </div>
                  <div className="p-4 flex-1 flex flex-col">
                    <h3 className={`text-lg font-bold mb-1 line-clamp-2 ${darkMode ? 'text-white' : 'text-gray-900'}`}>{highlight.title}</h3>
                    <p className={`text-sm mb-2 line-clamp-3 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>{highlight.description}</p>
                  </div>
                </a>
              ))
            )}
          </div>
        </div>
        {/* Sidebar */}
        <div className={`w-full md:w-80 sticky top-0 h-screen p-6 rounded-3xl shadow-lg flex flex-col transition-colors duration-300 ${darkMode ? 'bg-gray-900 border-purple-800' : 'bg-purple-50 border-purple-100'}` }>
          <div className="mb-4 flex items-center gap-2">
            <svg className="w-5 h-5 text-accent flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
            </svg>
            <div>
              <h2 className="text-gray-900 dark:text-white text-xl font-bold">Recent Headlines</h2>
              <p className={`text-xs mt-0.5 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>Latest breaking news</p>
            </div>
          </div>
          <div className="flex-1 overflow-y-auto custom-scroll">
            <RecentHeadlines hideTitle={true} hideViewAll={true} />
          </div>
          {/* View All Headlines Button (fixed below the scroll area) */}
          <div className="mt-5">
            <a
              href="/user/dashboard/all-headlines"
              className={`group flex items-center justify-between w-full px-4 py-3 border-l-4 border-l-accent border-y border-r text-sm font-semibold transition-colors duration-200 ${darkMode ? 'bg-gray-900 border-gray-700 text-gray-200 hover:bg-gray-800' : 'bg-white border-gray-200 text-gray-800 hover:bg-gray-50'}`}
            >
              <span>View All Headlines</span>
              <svg 
                className="w-4 h-4 text-accent transform group-hover:translate-x-1 transition-transform duration-200"
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
                strokeWidth={2.5}
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AllHighlightsPage;
