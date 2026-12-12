import React, { useEffect, useState, useContext } from 'react';
import { ThemeContext } from './Context/ThemeContext';

const apiBase = 'https://online-news-platform-backend.onrender.com/api/news';

const hasViewed = (newsId) => {
  const viewed = JSON.parse(sessionStorage.getItem('viewedNews') || '[]');
  return viewed.includes(newsId);
};

const markAsViewed = (newsId) => {
  const viewed = JSON.parse(sessionStorage.getItem('viewedNews') || '[]');
  viewed.push(newsId);
  sessionStorage.setItem('viewedNews', JSON.stringify(viewed));
};

const incrementViewCount = async (newsId) => {
  if (hasViewed(newsId)) return;
  await fetch(`${apiBase}/${newsId}/view`, { method: 'PATCH' });
  markAsViewed(newsId);
};

const NewsSection = () => {
  const { darkMode } = useContext(ThemeContext);
  const [featuredNews, setFeaturedNews] = useState([]);
  const [modalContent, setModalContent] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [loading, setLoading] = useState(true);

  const likeNews = async (id) => {
    const likedNews = JSON.parse(sessionStorage.getItem('likedNews') || '[]');
    if (likedNews.includes(id)) {
      alert("You’ve already liked this news item in this session.");
      return;
    }
    const res = await fetch(`${apiBase}/${id}/like`, { method: 'PATCH' });
    const data = await res.json();
    setFeaturedNews((prev) =>
      prev.map((n) => (n._id === id ? { ...n, likes: data.likes } : n))
    );
    likedNews.push(id);
    sessionStorage.setItem('likedNews', JSON.stringify(likedNews));
  };

  const showComments = async (id) => {
    const res = await fetch(`${apiBase}/${id}/comments`);
    const comments = await res.json();
    setModalContent({ id, comments });
    setShowModal(true);
  };

  const submitComment = async (e, id) => {
    e.preventDefault();
    const name = e.target.name.value.trim();
    const comment = e.target.comment.value.trim();
    if (!name || !comment) return;

    await fetch(`${apiBase}/${id}/comment`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, comment })
    });
    e.target.reset();
    showComments(id);
  };

  useEffect(() => {
    const loadNews = async () => {
      try {
        const res = await fetch(apiBase);
        const newsList = await res.json();
        const featured = newsList.filter((news) => news.isFeatured);
        for (let news of featured) await incrementViewCount(news._id);
        setFeaturedNews(featured);
        setLoading(false);
      } catch (err) {
        console.error('Error loading news:', err);
        setLoading(false);
      }
    };
    loadNews();
  }, []);

  return (
    <div className={`flex flex-col gap-3 w-full max-w-[1200px] px-3 sm:px-4 md:px-6 py-4 mx-auto mt-2 items-start transition-colors duration-300 ${darkMode ? 'bg-gray-900 text-white' : 'bg-white text-gray-900'}`}>
      {loading ? (
        <div className={`p-4 border flex-1 space-y-4 w-full animate-pulse ${darkMode ? 'bg-gray-900 border-gray-700' : 'bg-white border-gray-200'}`}>
          <div className={`h-6 w-1/3 rounded-sm ${darkMode ? 'bg-gray-700' : 'bg-gray-200'}`}></div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
            {Array(4).fill(0).map((_, i) => (
              <div key={i} className={`h-[260px] rounded-sm p-2 ${darkMode ? 'bg-gray-800' : 'bg-gray-100'}`}></div>
            ))}
          </div>
        </div>
      ) : (
        <div className={`p-4 w-full border ${darkMode ? 'bg-gray-900 border-gray-700' : 'bg-white border-gray-200'}`}>
          <div className={`flex items-center gap-2 pb-3 mb-4 border-b ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
            <svg className="w-5 h-5 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v18m9-9H3m15.364-6.364l-12.728 12.728M18.364 18.364L5.636 5.636" />
            </svg>
            <h2 className="text-gray-900 dark:text-white text-xl font-bold">You Might Also Like</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 w-full">
            {featuredNews.map((news) => (
              <div
                key={news._id}
                className={`border p-3 flex flex-col h-full group transition-colors duration-200 relative overflow-hidden ${darkMode ? 'bg-gray-900 border-gray-700 hover:bg-gray-800' : 'bg-white border-gray-200 hover:bg-gray-50'}`}
              >
                <div className="absolute top-3 right-3 z-10">
                  {news.isFeatured && (
                    <span className="bg-accent text-white text-[10px] px-2 py-0.5 font-bold">FEATURED</span>
                  )}
                </div>
                <img
                  src={news.image}
                  className={`w-full h-32 object-cover mb-3 ${darkMode ? 'bg-gray-900' : ''}`}
                  alt="news"
                  style={{ animation: 'fadeIn 1s forwards' }}
                />
                <h2 className={`text-base font-bold mb-1 line-clamp-2 ${darkMode ? 'text-white' : 'text-gray-800'}`}>{news.title}</h2>
                <p className={`text-xs mb-2 line-clamp-3 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>{news.description}</p>
                <div className={`flex justify-between text-xs mb-2 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}> 
                  <span><i className="fas fa-eye mr-1"></i>{news.views}</span>
                  <span className="flex items-center gap-1">
                    <svg className={`w-3.5 h-3.5 ${news.likes > 0 ? 'text-accent' : darkMode ? 'text-gray-600' : 'text-gray-400'}`} fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd" />
                    </svg>
                    {news.likes}
                  </span>
                </div>
                <div className="flex gap-2 mt-auto">
                  <button
                    className="bg-accent hover:bg-accent-dark flex-1 py-1.5 rounded-sm text-xs font-semibold transition-colors duration-200 flex items-center justify-center gap-1 text-white"
                    onClick={() => likeNews(news._id)}
                  >
                    <i className="fas fa-heart"></i> Like
                  </button>
                  <button
                    className={`flex-1 text-xs font-semibold transition-colors ${darkMode ? 'text-gray-300 hover:text-accent' : 'text-gray-600 hover:text-accent'}`}
                    onClick={() => showComments(news._id)}
                  >
                    <i className="fas fa-comment-alt mr-1"></i>Comment
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 💬 Comment Modal */}
      {showModal && modalContent && (
        <div className={`fixed inset-0 flex items-center justify-center z-50 px-4 ${darkMode ? 'bg-black bg-opacity-70' : 'bg-black bg-opacity-40'}`}> 
          <div className={`w-[90%] sm:w-[80%] md:max-w-sm p-5 relative border ${darkMode ? 'bg-gray-900 border-gray-700' : 'bg-white border-gray-200'}`}>
            <button
              onClick={() => setShowModal(false)}
              className={`absolute top-2 right-3 text-2xl transition-colors ${darkMode ? 'text-gray-400 hover:text-accent' : 'text-gray-500 hover:text-accent'}`}
            >
              &times;
            </button>
            <form
              onSubmit={(e) => submitComment(e, modalContent.id)}
              className="space-y-2 mt-2"
            >
              <input name="name" required placeholder="Your name" className={`border p-2 w-full rounded-sm text-xs focus:ring-1 focus:ring-accent ${darkMode ? 'bg-gray-900 border-gray-700 text-white' : 'border-gray-300'}`} />
              <textarea
                name="comment"
                required
                placeholder="Add a comment..."
                className={`border p-2 w-full rounded-sm text-xs focus:ring-1 focus:ring-accent ${darkMode ? 'bg-gray-900 border-gray-700 text-white' : 'border-gray-300'}`}
              ></textarea>
              <button className="bg-accent hover:bg-accent-dark text-white px-3 py-1.5 rounded-sm text-xs font-semibold">Post</button>
            </form>
            <ul className={`mt-3 space-y-1 text-xs max-h-40 overflow-y-auto pr-1 ${darkMode ? 'text-gray-200' : 'text-gray-700'}`}>
              {modalContent.comments.map((c, i) => (
                <li key={i} className={`px-2 py-1 ${darkMode ? 'bg-gray-800' : 'bg-gray-100'}`}><strong>{c.name}:</strong> {c.comment}</li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
};

export default NewsSection;
