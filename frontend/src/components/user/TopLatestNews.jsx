import React, { useEffect, useState, useContext } from 'react';
import { ThemeContext } from './Context/ThemeContext';
import { Link } from 'react-router-dom';

const LatestNews = () => {
  const { darkMode } = useContext(ThemeContext);
  const [newsList, setNewsList] = useState([]);
  const [loading, setLoading] = useState(true);
  // Track like state for each news item
  const [likedNews, setLikedNews] = useState({});
  const [likeCounts, setLikeCounts] = useState({});

  // Like handler for a news item
  const handleLike = async (newsId) => {
    if (likedNews[newsId]) return;
    try {
      // Use the correct backend endpoint for like
      const res = await fetch(`https://online-news-platform-backend.onrender.com/api/latest-headlines/${newsId}/like`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' }
      });
      const data = await res.json();
      setLikeCounts(prev => ({ ...prev, [newsId]: data.likes }));
      setLikedNews(prev => ({ ...prev, [newsId]: true }));
    } catch (err) {
      // Optionally handle error
    }
  };

  useEffect(() => {
    const loadLatestNewsCards = async () => {
      try {
        const res = await fetch("https://online-news-platform-backend.onrender.com/api/latest-news");
        const data = await res.json();
        const sliced = data.slice(0, 4);
        setNewsList(sliced);
        const likeMap = {};
        const likedMap = {};
        sliced.forEach(item => {
          likeMap[item._id] = item.likes || 0;
          likedMap[item._id] = false;
        });
        setLikeCounts(likeMap);
        setLikedNews(likedMap);
        setLoading(false);
      } catch (err) {
        console.error("Error loading latest news cards:", err);
        setLoading(false);
      }
    };

    loadLatestNewsCards();
  }, []);

  return (
    <div className={`relative w-full max-w-[1000px] mx-auto mt-2 px-3 md:px-4 py-3 border shadow-sm overflow-hidden transition-colors duration-300 ${darkMode ? 'bg-gray-900 border-gray-700' : 'bg-white border-gray-200'}`}>
      {/* Header Section */}
      <div className={`relative mb-3 pb-3 border-b ${darkMode ? 'border-gray-700 bg-gray-900' : 'border-gray-200 bg-white'}`}>
        {loading ? (
          <div className="flex items-center gap-3">
            <div className={`h-8 w-8 rounded-sm animate-pulse ${darkMode ? 'bg-gray-700' : 'bg-gray-200'}`}></div>
            <div className={`h-5 rounded-sm w-36 animate-pulse ${darkMode ? 'bg-gray-700' : 'bg-gray-200'}`}></div>
          </div>
        ) : (
          <div className="flex items-center justify-between flex-wrap gap-3">
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5 text-accent flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
              </svg>
              {/* Title */}
              <div>
                <h2 className="text-gray-900 dark:text-white text-xl font-bold">
                  Latest News
                </h2>
                <p className={`text-xs mt-0.5 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>Stay updated with breaking stories</p>
              </div>
            </div>

          </div>
        )}
      </div>

      {/* News Cards or Skeletons */}
      <div className="relative flex flex-col gap-2">
        {loading ? (
          Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className={`relative overflow-hidden p-3 border flex flex-col sm:flex-row items-start gap-3 animate-pulse ${darkMode ? 'border-gray-700 bg-gray-900' : 'border-gray-200 bg-white'}`}>
              <div className={`w-full sm:w-24 h-40 sm:h-24 rounded-sm ${darkMode ? 'bg-gray-700' : 'bg-gray-200'}`}>
              </div>
              <div className="flex-1 space-y-2 w-full">
                <div className={`h-5 rounded-sm w-4/5 ${darkMode ? 'bg-gray-700' : 'bg-gray-200'}`}></div>
                <div className={`h-3 rounded-lg w-full ${darkMode ? 'bg-gray-800' : 'bg-gray-200'}`}></div>
                <div className={`h-3 rounded-lg w-11/12 ${darkMode ? 'bg-gray-800' : 'bg-gray-200'}`}></div>
                <div className={`h-3 rounded-lg w-3/4 ${darkMode ? 'bg-gray-800' : 'bg-gray-200'}`}></div>
              </div>
            </div>
          ))
        ) : newsList.length === 0 ? (
          <div className={`text-center py-12 ${darkMode ? 'bg-gray-900' : ''}` }>
            <svg className={`w-16 h-16 mx-auto mb-4 ${darkMode ? 'text-gray-600' : 'text-gray-400'}` } fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
            </svg>
            <p className={`text-lg font-medium ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>No news available</p>
          </div>
        ) : (
          newsList.map((news, index) => (
            <div
              key={news._id}
              className={`group relative p-3 border border-r-0 flex flex-col sm:flex-row items-start gap-3 transition-colors duration-200 ${darkMode ? 'border-gray-700 bg-gray-900 hover:bg-gray-800' : 'border-gray-200 bg-white hover:bg-gray-50'}`}
            >
              {/* Image */}
              <Link
                to={`/user/dashboard/latestnewsview?id=${news._id}`}
                className={`relative w-full sm:w-28 h-40 sm:h-28 rounded-sm overflow-hidden flex-shrink-0 ${darkMode ? 'bg-gray-900' : 'bg-white'}`}
              >
                <img
                  src={news.image}
                  alt="News Thumbnail"
                  className="w-full h-full object-cover"
                />
              </Link>

              {/* Content */}
              <div className="flex-1 flex flex-col gap-2">
                <Link
                  to={`/user/dashboard/latestnewsview?id=${news._id}`}
                  className="block"
                >
                  <h3 className={`text-base font-bold line-clamp-2 leading-tight ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                    {news.title}
                  </h3>
                </Link>
                <p className={`text-sm line-clamp-2 leading-relaxed ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  {news.description}
                </p>
                {/* Meta Info */}
                <div className={`flex items-center gap-3 mt-1 text-xs ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}> 
                  <div className="flex items-center gap-1">
                    <svg className="w-3.5 h-3.5 text-accent" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
                    </svg>
                    <span className="font-medium">Published: {news.published_at ? new Date(news.published_at).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }) : ''}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <svg className="w-3.5 h-3.5 text-accent" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M10 12a2 2 0 100-4 2 2 0 000 4z" />
                      <path fillRule="evenodd" d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z" clipRule="evenodd" />
                    </svg>
                    <span className="font-medium">{news.category}</span>
                  </div>
                </div>
                {/* Like Button Row */}
                <div className="mt-2 flex items-center gap-2">
                  <button
                    onClick={() => handleLike(news._id)}
                    disabled={likedNews[news._id]}
                    className={`group flex items-center gap-1.5 px-3 py-1.5 font-medium text-xs rounded-sm border transition-colors duration-200 ${likedNews[news._id]
                      ? darkMode
                        ? 'bg-red-900/20 border-red-700 text-red-400 cursor-not-allowed opacity-70'
                        : 'bg-red-50 border-red-300 text-red-600 cursor-not-allowed opacity-70'
                      : darkMode
                        ? 'bg-gray-900 hover:bg-gray-800 text-gray-200 border-gray-600'
                        : 'bg-gray-100 hover:bg-gray-200 text-gray-700 border-gray-300'}`}
                  >
                    <svg className="w-3.5 h-3.5 transition-all duration-300" fill={likedNews[news._id] ? 'currentColor' : 'none'} stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                    </svg>
                    <span>{likedNews[news._id] ? 'Liked' : 'Like'}</span>
                    <span className="font-bold">({likeCounts[news._id] || 0})</span>
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Footer - See More Link */}
      <div className={`relative mt-3 pt-3 border-t ${darkMode ? 'border-gray-700 bg-gray-900' : 'border-gray-200 bg-white'}`}>
        {loading ? (
          <div className={`h-9 rounded-sm w-56 mx-auto animate-pulse ${darkMode ? 'bg-gray-700' : 'bg-gray-200'}`}></div>
        ) : (
          <div className="flex justify-end">
            <Link
              to="/user/dashboard/all-latestnews"
              className="bg-accent hover:bg-accent-dark inline-flex items-center gap-2 px-4 py-2 font-bold text-sm rounded-sm transition-colors duration-200 text-white"
            >
              <span>See More Latest News</span>
              <svg 
                className="w-5 h-5" 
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
    </div>
  );
};

export default LatestNews;
