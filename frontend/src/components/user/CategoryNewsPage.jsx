import React, { useEffect, useState, useContext } from "react";
import { ThemeContext } from "./Context/ThemeContext";
import { useSearchParams } from "react-router-dom";

const NewsPage = () => {
  const [searchParams] = useSearchParams();
  const { darkMode } = useContext(ThemeContext);
  const keyword = searchParams.get("state") || searchParams.get("category");

  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!keyword) return;

    document.title = `${keyword} News`;

    fetch(`https://online-news-platform-backend.onrender.com/api/newsapi/api-news-search?q=${keyword}`)
      .then((res) => res.json())
      .then((data) => {
        setArticles(data.articles || []);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Failed to load news:", err);
        setLoading(false);
      });
  }, [keyword]);

  if (!keyword) {
    return <p className="text-center text-red-500 py-6">Please provide a <code>state</code> or <code>category</code> in the URL.</p>;
  }

  return (
    <div className={`min-h-screen py-6 px-2 sm:px-6 flex justify-center items-start transition-colors duration-300 ${darkMode ? 'bg-gray-900' : 'bg-white'}`}>
      <div className="max-w-7xl w-full grid grid-cols-1 lg:grid-cols-4 gap-5">
        {/* Main content */}
        <main className={`lg:col-span-3 p-5 sm:p-6 border transition-colors duration-300 ${darkMode ? 'bg-gray-900 border-gray-700' : 'bg-white border-gray-200'}`}>
          <h1 className="text-gray-900 dark:text-white text-2xl sm:text-3xl font-bold mb-5 text-center sm:text-left tracking-tight">
            {keyword} News
          </h1>

          {loading ? (
            <div className="flex justify-center items-center min-h-[200px]">
              <span className="animate-spin rounded-full h-8 w-8 border-2 border-gray-300 border-t-accent"></span>
              <span className="ml-3 text-base font-semibold text-gray-600 dark:text-gray-300">Loading...</span>
            </div>
          ) : articles.length === 0 ? (
            <p className={`text-center text-lg ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>No news found for "{keyword}".</p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              {articles.map((article, idx) => (
                <div
                  key={idx}
                  className={`group border p-4 flex flex-col transition-colors duration-200 cursor-pointer relative overflow-hidden ${darkMode ? 'bg-gray-900 border-gray-700 hover:bg-gray-800' : 'bg-white border-gray-200 hover:bg-gray-50'}`}
                >
                  {article.urlToImage && (
                    <img
                      src={article.urlToImage}
                      alt="news"
                      className="w-full h-40 object-cover mb-4 z-10 relative"
                    />
                  )}
                  <h2 className={`font-bold text-base leading-snug line-clamp-2 mb-2 z-10 relative ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                    {article.title}
                  </h2>
                  <p className={`text-sm line-clamp-3 flex-grow z-10 relative ${darkMode ? 'text-gray-300' : 'text-gray-700'}` }>
                    {article.description}
                  </p>
                  <a
                    href={article.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-accent hover:bg-accent-dark mt-4 inline-block text-center text-white text-sm font-bold px-4 py-2 rounded-sm z-10 relative transition-colors duration-200"
                  >
                    Read More
                  </a>
                </div>
              ))}
            </div>
          )}
        </main>

        {/* Sidebar */}
        <aside className="lg:col-span-1 sticky top-4 transition-all duration-300 h-fit">
          <div className={`m-0 p-0 overflow-hidden border transition-colors duration-300 ${darkMode ? 'bg-gray-900 border-gray-700' : 'bg-white border-gray-200'}`}>
            <div className={`p-4 flex items-center gap-2 border-b ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
              <svg className="w-5 h-5 text-accent flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
              </svg>
              <h2 className="text-gray-900 dark:text-white text-xl font-bold">Top Headlines</h2>
            </div>
            <ul className={`text-sm space-y-2 list-none px-4 py-4 max-h-[600px] overflow-y-auto custom-scroll scrollbar-hide ${darkMode ? 'text-gray-200 bg-gray-900' : 'text-gray-700 bg-white'}`}>
              {articles.slice(0, 15).map((article, idx) => (
                <li key={idx} className="leading-tight">
                  <a
                    href={article.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`flex items-start gap-2 font-medium transition-colors duration-200 border-l-4 border-l-accent border-y border-r px-3 py-2 ${darkMode ? 'bg-gray-900 border-gray-700 hover:bg-gray-800' : 'bg-white border-gray-200 hover:bg-gray-50'}`}
                  >
                    <span className="inline-block w-6 h-6 flex-shrink-0 text-xs font-bold flex items-center justify-center bg-accent text-white">
                      {idx + 1}
                    </span>
                    <span className="line-clamp-2">
                      {article.title.length > 60
                        ? article.title.slice(0, 60) + "..."
                        : article.title}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>
    </div>
  );
};

export default NewsPage;
