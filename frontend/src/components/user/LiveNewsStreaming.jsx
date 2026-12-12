import React, { useEffect, useState, useRef, useContext } from 'react';
import { ThemeContext } from './Context/ThemeContext';

const LiveNewsStreaming = () => {
  const { darkMode } = useContext(ThemeContext);
  const [breakingNews, setBreakingNews] = useState([]);
  const [currentTime, setCurrentTime] = useState('');
  const [loading, setLoading] = useState(true);
  const pausedRef = useRef(false);

  // ⏰ Clock logic
  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      setCurrentTime(now.toLocaleTimeString());
    };

    updateClock();
    const intervalId = setInterval(updateClock, 1000);
    return () => clearInterval(intervalId);
  }, []);

  // 📡 Fetch breaking news with 4 sec delay
  useEffect(() => {
    const fetchBreakingNews = async () => {
      try {
        const res = await fetch('https://online-news-platform-backend.onrender.com/api/live-updates');
        const updates = await res.json();
        setBreakingNews(updates);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching live updates:', error);
        setBreakingNews([]);
        setLoading(false);
      }
    };

    fetchBreakingNews();
  }, []);

  const breakingNewsRef = useRef(null);
  useEffect(() => {
    if (loading || breakingNews.length < 2 || !breakingNewsRef.current) return undefined;

    const list = breakingNewsRef.current;
    let frameId;
    let lastTime = 0;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reduceMotion) return undefined;

    const scrollList = (time) => {
      if (!lastTime) lastTime = time;
      const elapsed = time - lastTime;

      if (!pausedRef.current && elapsed >= 30) {
        const loopPoint = list.scrollHeight / 2;
        if (list.scrollTop >= loopPoint - 1) {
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
  }, [loading, breakingNews]);

  const displayedUpdates = breakingNews.length > 1
    ? [...breakingNews, ...breakingNews]
    : breakingNews;

  return (
    <div className={`w-full mx-auto max-w-[1200px] mt-2 px-3 md:px-4 transition-colors duration-300 ${darkMode ? 'bg-gray-900' : 'bg-white'}`}>
      <div className={`relative overflow-hidden border shadow-sm transition-colors duration-300 ${darkMode ? 'border-gray-700 bg-gray-900' : 'border-gray-200 bg-white'}`}>
        {/* Header */}
        <div className={`relative flex flex-col md:flex-row md:items-center md:justify-between gap-3 px-4 py-3 border-b transition-colors duration-300 ${darkMode ? 'border-gray-700 bg-gray-900' : 'border-gray-200 bg-white'}`}>
          {loading ? (
            <>
              {/* Header skeleton */}
              <div className="flex items-center gap-3">
                <div className={`h-8 w-8 rounded-sm animate-pulse ${darkMode ? 'bg-gray-700' : 'bg-gray-200'}`} />
                <div className="space-y-2">
                  <div className={`h-6 w-56 rounded-sm animate-pulse ${darkMode ? 'bg-gray-700' : 'bg-gray-200'}`} />
                  <div className={`h-4 w-40 rounded animate-pulse ${darkMode ? 'bg-gray-700' : 'bg-gray-200'}`} />
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className={`h-8 w-16 rounded-sm animate-pulse ${darkMode ? 'bg-gray-700' : 'bg-gray-200'}`} />
                <div className={`h-9 w-24 rounded-lg animate-pulse ${darkMode ? 'bg-gray-700' : 'bg-gray-200'}`} />
              </div>
            </>
          ) : (
            <>
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5 text-accent flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                </svg>

                <div>
                  <h1 className="text-gray-900 dark:text-white text-xl font-bold tracking-tight">Live News Streaming</h1>
                  <p className={`text-xs mt-0.5 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>Real-time updates & broadcast</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="flex items-center gap-2 px-3 py-1.5 bg-accent text-white">
                  <span className="w-2 h-2 bg-white" />
                  <span className="text-xs font-bold tracking-wide">LIVE</span>
                </div>
                <div className={`px-3 py-1.5 border text-sm font-mono ${darkMode ? 'bg-gray-900 border-gray-700 text-gray-300' : 'bg-white border-gray-200 text-gray-700'}`}>
                  {currentTime}
                </div>
              </div>
            </>
          )}
        </div>

        {/* Content area */}
        <div className={`relative grid grid-cols-1 lg:grid-cols-3 gap-4 px-4 py-4 transition-colors duration-300 ${darkMode ? 'bg-gray-900' : 'bg-white'}`}>
          {loading ? (
            <>
              {/* Video skeleton */}
              <div className="lg:col-span-2 space-y-4">
                <div className={`h-8 w-2/3 rounded-sm ${darkMode ? 'bg-gray-700' : 'bg-gray-200'}`} />
                <div className={`relative h-72 rounded-sm overflow-hidden ${darkMode ? 'bg-gray-700' : 'bg-gray-200'}`}>
                </div>
              </div>
              {/* Breaking news skeleton */}
              <div className="space-y-3 max-h-[420px] overflow-hidden">
                <div className={`h-6 w-1/2 rounded-sm ${darkMode ? 'bg-gray-700' : 'bg-gray-200'}`} />
                {Array.from({ length: 6 }).map((_, i) => (
                  <div key={i} className={`h-5 rounded ${darkMode ? 'bg-gray-700' : 'bg-gray-200'}`} />
                ))}
              </div>
            </>
          ) : (
            <>
              {/* Video Section */}
              <div className="lg:col-span-2 relative">
                <div className={`group overflow-hidden border transition-colors duration-300 ${darkMode ? 'border-gray-700 bg-gray-900' : 'border-gray-200 bg-gray-50'}`}>
                  <div className="px-4 py-3 flex items-center gap-2">
                    <svg className="w-5 h-5 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                    </svg>
                    <h2 className={`text-base font-bold ${darkMode ? 'text-gray-200' : 'text-gray-800'}`}>Live Broadcast</h2>
                  </div>
                  <div className="relative pt-[56.25%]">
                    <iframe
                      src="https://www.youtube.com/embed/MzEFeIRJ0eQ?autoplay=1"
                      frameBorder="0"
                      allowFullScreen
                      title="Live News Stream"
                      className="absolute top-0 left-0 w-full h-full"
                    />
                  </div>
                </div>
              </div>

              {/* Breaking News Section */}
                <div className={`relative border max-h-[560px] overflow-hidden flex flex-col transition-colors duration-300 ${darkMode ? 'border-gray-700 bg-gray-900' : 'border-gray-200 bg-white'}`}>
                <div className={`px-4 py-3 flex items-center gap-2 border-b transition-colors duration-300 ${darkMode ? 'border-gray-700 bg-gray-900' : 'border-gray-200 bg-white'}`}>
                  <svg className="w-5 h-5 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
                  </svg>
                  <h2 className={`text-sm font-bold tracking-wide uppercase ${darkMode ? 'text-gray-200' : 'text-gray-700'}`}>Breaking News</h2>
                </div>
                <ul
                  ref={breakingNewsRef}
                  onMouseEnter={() => { pausedRef.current = true; }}
                  onMouseLeave={() => { pausedRef.current = false; }}
                  onFocusCapture={() => { pausedRef.current = true; }}
                  onBlurCapture={() => { pausedRef.current = false; }}
                  className={`flex-1 overflow-y-auto custom-scroll space-y-2 p-4 ${darkMode ? 'bg-gray-900' : 'bg-white'}`}
                  aria-label="Top-to-bottom breaking news list"
                >
                  {displayedUpdates.length > 0 ? (
                    displayedUpdates.map((update, idx) => (
                      <li
                        key={`${update._id || update.message}-${idx}`}
                        className={`relative px-3 py-2 border text-sm transition-colors duration-200 ${darkMode ? 'border-gray-700 text-gray-200 hover:bg-gray-800' : 'border-gray-200 text-gray-800 hover:bg-gray-50'}`}
                      >
                        {update.message}
                      </li>
                    ))
                  ) : (
                    <li className={`text-center italic py-6 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>No live updates available.</li>
                  )}
                </ul>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default LiveNewsStreaming;
