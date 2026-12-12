import React, { useState, useEffect, useContext } from 'react';
import { SearchContext } from './Context/SearchContext';
import { ThemeContext } from './Context/ThemeContext';

const TopSearchedNews = () => {
  const { keyword, triggerSearch } = useContext(SearchContext);
  const { darkMode } = useContext(ThemeContext);
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(false);


  const fetchNewsByKeyword = async (searchTerm) => {
    try {
      setLoading(true);
      const res = await fetch(`https://online-news-platform-backend.onrender.com/api/newsapi/api-news-search?q=${searchTerm}`);
      const data = await res.json();
      setArticles(data.articles || []);
    } catch (err) {
      console.error('Error fetching news:', err);
    } finally {
      setLoading(false);
    }
  };

  // Run effect after handleSearch() or keyword change
  useEffect(() => {
    if (keyword.trim()) {
      console.log("Searching for:", keyword); // Debug line
      fetchNewsByKeyword(keyword);
      document.getElementById('search-results')?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [triggerSearch, keyword]);


  useEffect(() => {
    fetchNewsByKeyword('Technology');
  }, []);

  return (
    <div className={`w-full max-w-[1200px] mx-auto mt-2 px-4 transition-colors duration-300 ${darkMode ? 'bg-gray-900' : 'bg-white'}` }>
      <div className={`relative p-4 border shadow-sm overflow-hidden transition-colors duration-300 ${darkMode ? 'bg-gray-900 border-gray-700' : 'bg-white border-gray-200'}` }>
        {/* Header Section */}
        <div className={`relative mb-4 pb-3 border-b transition-colors duration-300 ${darkMode ? 'border-gray-700 bg-gray-900' : 'border-gray-200 bg-white'}` }>
          {loading ? (
            <div className="flex items-center gap-4">
              <div className="h-8 w-8 bg-gray-200 dark:bg-gray-700 rounded-sm animate-pulse"></div>
              <div className="space-y-2">
                <div className="h-6 w-64 bg-gray-200 dark:bg-gray-700 rounded-sm animate-pulse"></div>
                <div className="h-4 w-48 bg-gray-200 dark:bg-gray-700 rounded animate-pulse"></div>
              </div>
            </div>
          ) : (
            <div className="flex items-center justify-between flex-wrap gap-4">
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5 text-accent flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-4.35-4.35m1.35-5.15a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
                
                {/* Title */}
                <div>
                  <h2 className="text-gray-900 dark:text-white text-xl font-bold">
                    You May Know
                  </h2>
                  <p className={`text-xs mt-0.5 ${darkMode ? 'text-gray-300' : 'text-gray-500'}` }>Popular stories worth reading</p>
                </div>
              </div>

            </div>
          )}
        </div>

        {/* News Cards Grid */}
        <div id="search-results" className={`relative grid gap-3 sm:grid-cols-2 lg:grid-cols-4 transition-colors duration-300 ${darkMode ? 'bg-gray-900' : 'bg-white'}` }>
          {loading
            ? Array(4).fill().map((_, idx) => (
                <div key={idx} className={`relative overflow-hidden border p-3 flex flex-col gap-3 transition-colors duration-300 ${darkMode ? 'border-gray-700 bg-gray-900' : 'border-gray-200 bg-white'}` }>
                  <div className={`w-full h-40 rounded-sm relative overflow-hidden ${darkMode ? 'bg-gray-700' : 'bg-gray-200'}`}>
                  </div>
                    <div className="space-y-3">
                      <div className={`h-5 rounded-sm w-5/6 ${darkMode ? 'bg-gray-700' : 'bg-gray-200'}` }></div>
                      <div className={`h-4 rounded w-full ${darkMode ? 'bg-gray-800' : 'bg-gray-200'}` }></div>
                      <div className={`h-4 rounded w-11/12 ${darkMode ? 'bg-gray-800' : 'bg-gray-200'}` }></div>
                      <div className={`h-9 rounded-sm w-full mt-2 ${darkMode ? 'bg-gray-700' : 'bg-gray-200'}` }></div>
                  </div>
                </div>
              ))
            : articles.length > 0
            ? articles.map((article, idx) => (
                <div
                  key={idx}
                  className={`group relative border overflow-hidden flex flex-col transition-colors duration-200 ${darkMode ? 'border-gray-700 bg-gray-900 hover:bg-gray-800' : 'border-gray-200 bg-white hover:bg-gray-50'}`}
                >
                  {/* Image Container */}
                  <div className="relative h-40 overflow-hidden">
                    <img
                      src={article.urlToImage || 'https://placehold.co/300x160?text=News'}
                      alt="news"
                      className="w-full h-full object-cover"
                    />
                    {/* Source Badge */}
                    {article.source?.name && (
                      <div className={`absolute top-2 left-2 px-2 py-1 text-xs font-bold ${darkMode ? 'bg-gray-900 text-gray-200' : 'bg-white text-gray-700'}` }>
                        {article.source.name}
                      </div>
                    )}
                  </div>

                  {/* Content */}
                  <div className="p-4 flex flex-col flex-grow gap-3">
                    <h3 className={`font-bold text-base line-clamp-2 leading-tight ${darkMode ? 'text-white' : 'text-gray-900'}` }>
                      {article.title}
                    </h3>
                    <p className={`text-sm line-clamp-3 leading-relaxed flex-grow ${darkMode ? 'text-gray-300' : 'text-gray-600'}` }>
                      {article.description || 'No description available.'}
                    </p>

                    {/* Read More Button */}
                    <a
                      href={article.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-accent hover:bg-accent-dark inline-flex items-center justify-center gap-2 text-white text-sm font-bold px-4 py-2 rounded-sm mt-auto transition-colors duration-200"
                    >
                      <span>Read More</span>
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                      </svg>
                    </a>
                  </div>

                </div>
              ))
            : (
              <div className={`col-span-full text-center py-16 transition-colors duration-300 ${darkMode ? 'bg-gray-900' : 'bg-white'}` }>
                <svg className={`w-20 h-20 mx-auto mb-4 ${darkMode ? 'text-gray-600' : 'text-gray-400'}` } fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <p className={`text-lg font-medium ${darkMode ? 'text-gray-300' : 'text-gray-500'}` }>No articles found</p>
                <p className={`text-sm mt-1 ${darkMode ? 'text-gray-400' : 'text-gray-500'}` }>Try searching for something else</p>
              </div>
            )
          }
        </div>
      </div>
    </div>
  );
};

export default TopSearchedNews;
