import React, { useEffect, useState } from 'react';
import { ThemeContext } from './Context/ThemeContext';

const AllRecentHeadlinesPage = () => {
  const [headlines, setHeadlines] = useState([]);
  const { darkMode } = React.useContext(ThemeContext);

  useEffect(() => {
    const loadAllHeadlines = async () => {
      try {
        const res = await fetch("https://online-news-platform-backend.onrender.com/api/headlines");
        const data = await res.json();
        setHeadlines(data);
      } catch (err) {
        console.error("Error loading all headlines:", err);
      }
    };
    loadAllHeadlines();
  }, []);

  return (
    <div className={`min-h-screen px-4 py-8 font-inter transition-colors duration-300 ${darkMode ? 'bg-gray-900' : 'bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50'}` }>
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-8 min-h-screen">
        {/* Main content */}
        <div className={`w-full md:w-[72%] flex flex-col p-8 rounded-3xl border shadow-xl transition-colors duration-300 ${darkMode ? 'bg-gray-900 border-purple-800' : 'bg-white border-purple-100'}` }>
          <h2 className="text-gray-900 dark:text-white text-2xl font-bold mb-6 flex items-center gap-2 tracking-tight">
            <svg className="w-6 h-6 text-accent flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
            </svg>
            All Recent Headlines
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {headlines.length === 0 ? (
              <p className={`text-sm col-span-full ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>No headlines found.</p>
            ) : (
              headlines.map((headline) => (
                <a
                  key={headline._id}
                  href={`/user/dashboard/headlineview?id=${headline._id}`}
                  className={`group rounded-2xl shadow-md border transition-all duration-200 flex flex-col overflow-hidden hover:-translate-y-1 hover:shadow-2xl ${darkMode ? 'bg-gray-800 border-purple-800' : 'bg-white border-gray-100'}`}
                >
                  <div className="h-48 overflow-hidden relative">
                    <img
                      src={headline.image}
                      alt={headline.headline}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      style={{ animation: 'fadeIn 1s forwards' }}
                    />
                    <span className="absolute top-2 left-2 bg-accent text-white text-xs px-2 py-0.5 font-semibold">Recent</span>
                  </div>
                  <div className="p-4 flex-1 flex flex-col">
                    <h3 className={`text-lg font-bold mb-1 line-clamp-2 ${darkMode ? 'text-white' : 'text-gray-900'}`}>{headline.headline}</h3>
                    <p className={`text-sm mb-2 line-clamp-3 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>{headline.description}</p>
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
              <path strokeLinecap="round" strokeLinejoin="round" d="M7 7h10M7 12h10M7 17h7M5 3h14a2 2 0 012 2v14a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2z" />
            </svg>
            <div>
              <h2 className="text-gray-900 dark:text-white text-xl font-bold">Explore Topics</h2>
              <p className={`text-xs mt-0.5 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>Browse stories by topic</p>
            </div>
          </div>
          <div className="flex-1 overflow-y-auto custom-scroll space-y-2">
            {['Technology', 'Politics', 'Business', 'Sports', 'Entertainment', 'Health'].map((topic, index) => (
              <a
                key={topic}
                href={`/user/dashboard/categorynewspage?category=${encodeURIComponent(topic)}`}
                className={`group flex items-center gap-3 p-3 border-l-4 border-l-accent border-y border-r transition-colors duration-200 ${darkMode ? 'bg-gray-900 border-gray-700 hover:bg-gray-800' : 'bg-white border-gray-200 hover:bg-gray-50'}`}
              >
                <span className="w-6 h-6 flex items-center justify-center bg-accent text-white text-xs font-bold">{index + 1}</span>
                <span className={`flex-1 text-sm font-semibold ${darkMode ? 'text-gray-200' : 'text-gray-800'}`}>{topic}</span>
                <svg className="w-4 h-4 text-accent transform group-hover:translate-x-1 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                </svg>
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AllRecentHeadlinesPage;
