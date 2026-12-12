import React, { useEffect, useState, useContext } from 'react';
import { ThemeContext } from './Context/ThemeContext';

const Poll = () => {
  const { darkMode } = useContext(ThemeContext);
  const [poll, setPoll] = useState(null);
  const [voted, setVoted] = useState(false);
  const [loading, setLoading] = useState(true);

  const fetchPoll = async () => {
    try {
      const res = await fetch('https://online-news-platform-backend.onrender.com/api/polls/latest');
      const data = await res.json();
      const alreadyVoted = localStorage.getItem(`voted_poll_${data._id}`);
      setVoted(!!alreadyVoted);
      setPoll(data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching poll:', error);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPoll();
  }, []);

  const vote = async (index) => {
    if (!poll) return;

    try {
      const res = await fetch(`https://online-news-platform-backend.onrender.com/api/polls/vote/${poll._id}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ optionIndex: index }),
      });

      const updatedPoll = await res.json();
      localStorage.setItem(`voted_poll_${poll._id}`, true);
      setPoll(updatedPoll);
      setVoted(true);
    } catch (error) {
      console.error('Error voting:', error);
    }
  };

  const getTotalVotes = () => poll?.votes.reduce((sum, v) => sum + v, 0) || 0;

  return (
    <div className={`p-4 mt-2 border max-w-md ${loading ? 'animate-pulse' : ''} ${darkMode ? 'bg-gray-900 border-gray-700 text-white' : 'bg-white border-gray-200 text-gray-900'}`}>
      {loading ? (
        <>
          <div className="h-5 w-32 bg-gray-300 rounded mb-4"></div>
          <div className="h-5 w-32 bg-gray-300 rounded mb-4"></div>
          <div className="h-5 w-32 bg-gray-300 rounded mb-4"></div>
          <div className="h-4 w-full bg-gray-200 rounded mb-2"></div>
          <div className="h-4 w-5/6 bg-gray-200 rounded mb-2"></div>
          <div className="h-4 w-full bg-gray-200 rounded mb-2"></div>
          <div className="h-4 w-5/6 bg-gray-200 rounded mb-2"></div>
          <div className="h-4 w-2/3 bg-gray-200 rounded mb-2"></div>
          <div className="h-4 w-full bg-gray-200 rounded mb-2"></div>
          <div className="h-4 w-2/3 bg-gray-200 rounded mb-2"></div>
          <div className="h-4 w-full bg-gray-200 rounded mb-2"></div>
          <div className="h-4 w-5/6 bg-gray-200 rounded mb-2"></div>
          <div className="h-4 w-full bg-gray-200 rounded mb-2"></div>
          <div className="h-4 w-5/6 bg-gray-200 rounded mb-2"></div>
          <div className="h-4 w-2/3 bg-gray-200 rounded mb-2"></div>
          <div className="h-4 w-full bg-gray-200 rounded mb-2"></div>
          <div className="h-4 w-2/3 bg-gray-200 rounded mb-2"></div>
        </>
      ) : (
        <>
          <div className={`flex items-center gap-2 pb-3 mb-3 border-b ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
            <svg className="w-5 h-5 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 19v-6m4 6V5m4 14v-9m4 9H3" />
            </svg>
            <h2 className="text-xl font-bold">Community Poll</h2>
          </div>

          <div className="text-sm">
            <p className={`text-xs font-semibold uppercase tracking-wide mb-2 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>Today's question</p>
            <h3 className="text-base font-bold leading-snug mb-4">
              {poll?.pollQuestion}
            </h3>

            {!voted ? (
              <div className="space-y-2">
                {Array.isArray(poll.options) && poll.options.length > 0 ? (
                  poll.options.map((option, idx) => (
                    <button
                      key={idx}
                      onClick={() => vote(idx)}
                      className={`group flex items-center justify-between w-full px-3 py-2.5 border text-left font-medium transition-colors duration-200 ${darkMode ? 'border-gray-700 hover:border-accent hover:bg-gray-800' : 'border-gray-200 hover:border-accent hover:bg-red-50'}`}
                    >
                      <span className="flex items-center gap-3">
                        <span className={`flex items-center justify-center w-6 h-6 text-xs font-bold border ${darkMode ? 'border-gray-600 text-gray-300' : 'border-gray-300 text-gray-600'}`}>
                          {String.fromCharCode(65 + idx)}
                        </span>
                        {option}
                      </span>
                      <svg className="w-4 h-4 text-accent opacity-0 group-hover:opacity-100 transition-opacity" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                      </svg>
                    </button>
                  ))
                ) : (
                  <div className={`text-center ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>No poll options available.</div>
                )}
              </div>
            ) : (
              <div className={`mt-4 pt-4 border-t ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-bold">Poll results</h3>
                  <span className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>{getTotalVotes()} votes</span>
                </div>
                <ul className={`space-y-3 text-xs ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  {Array.isArray(poll.options) && poll.options.length > 0 ? (
                    poll.options.map((option, idx) => {
                      const totalVotes = getTotalVotes();
                      const votes = poll.votes[idx];
                      const percent = totalVotes === 0 ? 0 : ((votes / totalVotes) * 100).toFixed(1);
                      return (
                        <li key={idx}>
                          <div className="flex items-center justify-between mb-1">
                            <span className={`font-medium ${darkMode ? 'text-gray-200' : 'text-gray-700'}`}>{option}</span>
                            <span className="font-bold">{percent}%</span>
                          </div>
                          <div className={`w-full h-2 ${darkMode ? 'bg-gray-700' : 'bg-gray-200'}`}>
                            <div
                              className="h-2 bg-accent"
                              style={{ width: `${percent}%` }}
                            />
                          </div>
                          <div className={`text-xs mt-1 ${darkMode ? 'text-gray-500' : 'text-gray-500'}`}>{votes} vote{votes !== 1 ? 's' : ''}</div>
                        </li>
                      );
                    })
                  ) : (
                    <li className="text-gray-500 text-center">No poll options available.</li>
                  )}
                </ul>
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
};

export default Poll;
