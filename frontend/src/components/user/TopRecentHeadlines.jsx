import React, { useEffect, useState, useContext, useRef } from 'react';
import { ThemeContext } from './Context/ThemeContext';
import { Link } from 'react-router-dom';
import '../../App.css';

const RecentHeadlines = ({ hideTitle, hideViewAll }) => {
  const { darkMode } = useContext(ThemeContext);
  const [headlines, setHeadlines] = useState([]);
  const [loading, setLoading] = useState(true);
  const listRef = useRef(null);

  useEffect(() => {
    const loadHeadlines = async () => {
      try {
        const res = await fetch("https://online-news-platform-backend.onrender.com/api/headlines");
        const data = await res.json();
        setHeadlines(data.slice(0, 10));
        setLoading(false);
      } catch (err) {
        console.error("Error loading headlines:", err);
        setLoading(false);
      }
    };

    loadHeadlines();
  }, []);

  useEffect(() => {
    if (loading || headlines.length < 2 || !listRef.current) return undefined;

    const list = listRef.current;
    let frameId;
    let lastTime = 0;

    const scrollList = (time) => {
      if (!lastTime) lastTime = time;
      const elapsed = time - lastTime;

      if (elapsed >= 30) {
        if (list.scrollTop + list.clientHeight >= list.scrollHeight - 1) {
          list.scrollTop = 0;
        } else {
          list.scrollTop += 1;
        }
        lastTime = time;
      }

      frameId = requestAnimationFrame(scrollList);
    };

    frameId = requestAnimationFrame(scrollList);
    return () => cancelAnimationFrame(frameId);
  }, [loading, headlines]);

  return (
    <div className={`group relative border p-4 flex flex-col w-full max-w-md overflow-hidden ${darkMode ? 'bg-gray-900 border-gray-700' : 'bg-white border-gray-200'}`}>
      {/* Header Section */}
      {!loading && !hideTitle && (
        <div className={`relative mb-3 pb-3 border-b ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5 text-accent flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
              </svg>
              <div>
                <h2 className="text-gray-900 dark:text-white text-xl font-bold">
                  Recent Headlines
                </h2>
                <p className={`text-xs mt-0.5 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>Latest breaking news</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Headlines List */}
      <div ref={listRef} className="relative flex-1 overflow-y-auto custom-scroll max-h-[530px] pr-2" aria-label="Breaking news headlines">
        <ul className="space-y-2">
          {loading ? (
            Array.from({ length: 16 }).map((_, idx) => (
              <li
                key={idx}
                className="relative overflow-hidden"
              >
                <div className={`h-12 rounded-sm animate-pulse ${darkMode ? 'bg-gray-700' : 'bg-gray-200'}`}>
                </div>
              </li>
            ))
          ) : headlines.length === 0 ? (
            <li className={`text-center py-8 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
              <svg className="w-12 h-12 mx-auto mb-3 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
              </svg>
              <p className="font-medium">No headlines available</p>
            </li>
          ) : (
            headlines.map((h, index) => (
              <li
                key={index}
                className="group/item relative"
              >
                <Link
                  to={`/user/dashboard/headlineview?id=${h._id}`}
                  className={`block p-3 border-l-2 transition-colors duration-200 ${darkMode ? 'bg-gray-900 border-l-accent border-y border-r border-gray-700 hover:bg-gray-800' : 'bg-white border-l-accent border-y border-r border-gray-200 hover:bg-gray-50'}`}
                >
                  {/* Number Badge */}
                  <div className="flex items-start gap-3">
                    <span className="flex-shrink-0 flex items-center justify-center w-6 h-6 bg-accent text-white text-xs font-bold">
                      {index + 1}
                    </span>
                    
                    <div className="flex-1 min-w-0">
                      <p className={`text-sm font-semibold line-clamp-2 leading-relaxed ${darkMode ? 'text-gray-200' : 'text-gray-800'}`}>
                        {h.headline}
                      </p>
                    </div>

                    <svg 
                      className={`flex-shrink-0 w-4 h-4 transform group-hover/item:translate-x-1 transition-all duration-300 opacity-0 group-hover/item:opacity-100 ${darkMode ? 'text-gray-500 group-hover/item:text-accent' : 'text-gray-400 group-hover/item:text-accent'}`}
                      fill="none" 
                      stroke="currentColor" 
                      viewBox="0 0 24 24"
                      strokeWidth={2.5}
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                    </svg>
                  </div>

                </Link>
              </li>
            ))
          )}
        </ul>
      </div>

      {/* Footer - View More Link */}
      {!hideViewAll && !loading && headlines.length > 0 && (
        <div className={`relative mt-3 pt-3 border-t ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
          <Link
            to="/user/dashboard/all-headlines"
            className={`group flex items-center justify-between w-full px-3 py-2.5 border-l-4 border-l-accent border-y border-r transition-colors duration-200 ${darkMode ? 'bg-gray-900 border-gray-700 text-gray-200 hover:bg-gray-800' : 'bg-white border-gray-200 text-gray-800 hover:bg-gray-50'}`}
          >
            <span className="text-sm font-semibold">View All Recent Headlines</span>
            <svg 
              className="w-4 h-4 text-accent transform group-hover:translate-x-1 transition-transform duration-200"
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
              strokeWidth={2.5}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </Link>
        </div>
      )}
    </div>
  );
};

export default RecentHeadlines;
