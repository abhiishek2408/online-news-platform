import React, { useEffect, useState, useContext } from 'react';
import { ThemeContext } from './Context/ThemeContext';
import { Link } from 'react-router-dom';

const TopHighlight = () => {
  const { darkMode } = useContext(ThemeContext);
  const [highlight, setHighlight] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isLiked, setIsLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(0);
  const [isBookmarked, setIsBookmarked] = useState(false);

  useEffect(() => {
    const loadHighlight = async () => {
      try {
        const res = await fetch('https://online-news-platform-backend.onrender.com/api/highlights');
        const data = await res.json();
        
      setTimeout(() => {
      setHighlight(data[0]);
      setLikeCount(data[0]?.likes || 0);
      
      // Check if already bookmarked
      const bookmarks = JSON.parse(localStorage.getItem('bookmarkedHighlights') || '[]');
      setIsBookmarked(bookmarks.includes(data[0]?._id));
      
      setLoading(false);
      }, 2000);
    } catch (err) {
      console.error("Error loading highlight:", err);
      setLoading(false); // Still hide skeleton if error
    }
    };

    loadHighlight();
  }, []);

  const handleLike = async () => {
    if (isLiked) return; // Prevent multiple likes
    
    try {
      const res = await fetch(`https://online-news-platform-backend.onrender.com/api/managehighlights/${highlight._id}/like`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        }
      });
      const data = await res.json();
      setLikeCount(data.likes);
      setIsLiked(true);
    } catch (err) {
      console.error("Error liking highlight:", err);
    }
  };

  const handleBookmark = () => {
    if (!highlight) return;

    const bookmarks = JSON.parse(localStorage.getItem('bookmarkedHighlights') || '[]');
    
    if (bookmarks.includes(highlight._id)) {
      alert('This highlight is already bookmarked!');
      return;
    }

    // Add to bookmarks
    bookmarks.push(highlight._id);
    localStorage.setItem('bookmarkedHighlights', JSON.stringify(bookmarks));
    setIsBookmarked(true);
    alert('Added to bookmarks!');
  };

  return (
    <div className={`flex flex-col w-full gap-2 ${darkMode ? 'bg-gray-900' : 'bg-white'} transition-colors duration-300`}>
      <div className={`w-full shadow-sm overflow-hidden border ${darkMode ? 'border-gray-700 bg-gray-800' : 'border-gray-200 bg-white'}`}>
        
        {/* Content or Skeleton */}
        <div className="flex flex-col h-full">
          {loading ? (
            <div className={`p-4 space-y-4 animate-pulse ${darkMode ? 'bg-gray-900' : 'bg-white'}`}>
              {/* Skeleton Header */}
              <div className="space-y-3">
                <div className={`h-8 ${darkMode ? 'bg-gray-700' : 'bg-gray-200'} rounded-sm w-3/4`}></div>
                <div className={`h-4 ${darkMode ? 'bg-gray-700' : 'bg-gray-200'} rounded w-1/2`}></div>
              </div>
              
              {/* Skeleton Image */}
              <div className={`h-64 ${darkMode ? 'bg-gray-700' : 'bg-gray-200'} rounded-sm`}></div>
              
              {/* Skeleton Text */}
              <div className="space-y-3">
                <div className={`h-4 ${darkMode ? 'bg-gray-700' : 'bg-gray-200'} rounded w-full`}></div>
                <div className={`h-4 ${darkMode ? 'bg-gray-700' : 'bg-gray-200'} rounded w-11/12`}></div>
                <div className={`h-4 ${darkMode ? 'bg-gray-700' : 'bg-gray-200'} rounded w-5/6`}></div>
              </div>
            </div>
          ) : (
            highlight && (
              <>
                {/* Header Section */}
                <div className={`relative px-4 py-3 border-b ${darkMode ? 'border-gray-700 bg-gray-900' : 'border-gray-200 bg-white'} overflow-hidden`}>
                  <div className="relative flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <svg className="w-5 h-5 text-accent flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.89a1 1 0 00-.364 1.118l1.519 4.674c.3.921-.755 1.688-1.54 1.118l-3.976-2.89a1 1 0 00-1.176 0l-3.976 2.89c-.784.57-1.838-.197-1.539-1.118l1.519-4.674a1 1 0 00-.364-1.118l-3.976-2.89c-.783-.57-.38-1.81.588-1.81h4.915a1 1 0 00.95-.69l1.519-4.674z" />
                      </svg>
                      <div>
                        <h2 className="text-gray-900 dark:text-white text-xl font-bold tracking-tight">
                          Top Highlight
                        </h2>
                        <p className={`text-xs mt-0.5 flex items-center gap-1.5 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                          <span className="font-medium">Featured story curated just for you</span>
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Content Section */}
                <div className={`px-4 py-3 flex-1 flex flex-col space-y-3 ${darkMode ? 'bg-gray-900' : 'bg-white'} transition-colors duration-300`}>
                  {/* Title */}
                  <Link
                    to={`/user/dashboard/articleviewpage?id=${highlight._id}`}
                    className="group relative block px-3 py-2 -mx-2 transition-colors duration-200 hover:bg-gray-50 dark:hover:bg-gray-800"
                  >
                    <h3 className="text-gray-900 dark:text-white text-3xl md:text-4xl font-extrabold leading-tight tracking-tight line-clamp-3">
                      {highlight.title}
                    </h3>
                  </Link>


                      {/* Meta Info Section - matches requested design */}
                      <div className="flex items-center justify-between gap-3 mb-1 mt-3 flex-wrap">
                        <div className={`flex items-center gap-1.5 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                          <svg className="w-4 h-4 text-accent" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
                          </svg>
                          <span className="text-xs font-medium">Published: {highlight.published_at ? new Date(highlight.published_at).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }) : ''}</span>
                        </div>
                        <div className="flex items-center gap-3">
                          <div className={`flex items-center gap-1.5 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                            <svg className="w-4 h-4 text-accent" fill="currentColor" viewBox="0 0 20 20">
                              <path d="M10 12a2 2 0 100-4 2 2 0 000 4z" />
                              <path fillRule="evenodd" d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z" clipRule="evenodd" />
                            </svg>
                            <span className="text-xs font-medium">{highlight.category}</span>
                          </div>
                          <div className={`flex items-center gap-1.5 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                            <svg className="w-4 h-4 text-accent" fill="currentColor" viewBox="0 0 20 20">
                              <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                            </svg>
                            <span className="text-xs font-medium">{highlight.state}{highlight.state && highlight.country ? ', ' : ''}{highlight.country}</span>
                          </div>
                        </div>
                      </div>

                      
                 

                  {/* Image with Overlay Effect */}
                  <Link 
                    to={`/user/dashboard/articleviewpage?id=${highlight._id}`}
                    className={`group relative block overflow-hidden ${darkMode ? 'bg-gray-900' : 'bg-white'}`}
                  >
                    <div className="relative overflow-hidden">
                      <img
                        src={highlight.image}
                        alt="Top Highlight"
                        className="w-full h-64 object-cover"
                      />
                    </div>
                  </Link>

                  {/* Description */}
                  <div className="flex-1">
                    <p className={`text-base leading-relaxed line-clamp-3 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                      {highlight.description}
                    </p>
                  </div>

                  {/* Divider */}
                  <div className={`border-t ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}></div>

                  {/* Footer with CTA */}
                  <div className="flex items-center justify-between flex-wrap gap-3">
                    <div className="flex items-center gap-3 flex-wrap">
                      <div className={`flex items-center gap-2 text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                        <svg className="w-4 h-4 text-accent" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
                        </svg>
                        <span className="font-medium">Trending Now</span>
                      </div>
                      
                      {/* Action Buttons */}
                      <div className="flex items-center gap-2">
                        {/* Bookmark Button */}
                        <button
                          onClick={handleBookmark}
                          disabled={isBookmarked}
                          className={`group flex items-center gap-1.5 px-3 py-1.5 font-medium text-xs rounded-sm border transition-colors duration-200 ${isBookmarked
                            ? darkMode
                              ? 'bg-red-900/20 border-red-700 text-red-400 cursor-not-allowed'
                              : 'bg-red-50 border-red-300 text-red-600 cursor-not-allowed'
                            : darkMode
                              ? 'bg-gray-800 hover:bg-gray-700 text-gray-300 border-gray-600 hover:border-gray-500 hover:scale-105'
                              : 'bg-gray-100 hover:bg-gray-200 text-gray-700 border-gray-300 hover:border-gray-400 hover:scale-105'}`}
                        >
                          <svg 
                            className="w-3.5 h-3.5 transition-all duration-300" 
                            fill={isBookmarked ? "currentColor" : "none"} 
                            stroke="currentColor" 
                            viewBox="0 0 24 24" 
                            strokeWidth={2}
                          >
                            <path strokeLinecap="round" strokeLinejoin="round" d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
                          </svg>
                          <span>{isBookmarked ? 'Saved' : 'Save'}</span>
                        </button>
                        
                        {/* Share Button */}
                        <button
                          onClick={() => {
                            if (navigator.share) {
                              navigator.share({
                                title: highlight.title,
                                text: highlight.description,
                                url: window.location.origin + `/user/dashboard/articleviewpage?id=${highlight._id}`
                              }).catch(() => {});
                            } else {
                              navigator.clipboard.writeText(window.location.origin + `/user/dashboard/articleviewpage?id=${highlight._id}`);
                              alert('Link copied to clipboard!');
                            }
                          }}
                          className={`group flex items-center gap-1.5 px-3 py-1.5 font-medium text-xs rounded-sm border transition-colors duration-200 ${darkMode
                            ? 'bg-gray-800 hover:bg-gray-700 text-gray-300 border-gray-600 hover:border-gray-500'
                            : 'bg-gray-100 hover:bg-gray-200 text-gray-700 border-gray-300 hover:border-gray-400'}`}
                        >
                          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
                          </svg>
                          <span>Share</span>
                        </button>
                        
                        {/* Like Button */}
                        <button
                          onClick={handleLike}
                          disabled={isLiked}
                          className={`group flex items-center gap-1.5 px-3 py-1.5 font-medium text-xs rounded-sm border transition-colors duration-200 ${isLiked
                            ? darkMode
                              ? 'bg-red-900/20 border-red-700 text-red-400 cursor-not-allowed'
                              : 'bg-red-50 border-red-300 text-red-600 cursor-not-allowed'
                            : darkMode
                              ? 'bg-gray-800 hover:bg-gray-700 text-gray-300 border-gray-600 hover:border-gray-500 hover:scale-105'
                              : 'bg-gray-100 hover:bg-gray-200 text-gray-700 border-gray-300 hover:border-gray-400 hover:scale-105'}`}
                        >
                          <svg 
                            className="w-3.5 h-3.5 transition-all duration-300" 
                            fill={isLiked ? "currentColor" : "none"} 
                            stroke="currentColor" 
                            viewBox="0 0 24 24" 
                            strokeWidth={2}
                          >
                            <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                          </svg>
                          <span>{isLiked ? 'Liked' : 'Like'}</span>
                          {likeCount > 0 && <span className="font-bold">({likeCount})</span>}
                        </button>
                      </div>
                    </div>
                    
                    <Link
                      to="/user/dashboard/allhighlightnews"
                      className="bg-accent hover:bg-accent-dark group relative flex items-center gap-2 px-5 py-2.5 text-white font-bold text-sm rounded-sm transition-colors duration-200"
                    >
                      <span className="relative z-10">View All Highlights</span>
                      <svg 
                        className="relative z-10 w-4 h-4 transform group-hover:translate-x-1 transition-transform duration-300" 
                        fill="none" 
                        stroke="currentColor" 
                        viewBox="0 0 24 24"
                        strokeWidth={2.5}
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                      </svg>
                    </Link>
                  </div>
                </div>
              </>
            )
          )}
        </div>
      </div>
    </div>
  );
};

export default TopHighlight;
