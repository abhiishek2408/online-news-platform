import React, { useState, useContext } from 'react';
import { ThemeContext } from './Context/ThemeContext';
import axios from 'axios';

const SubscriptionPage = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  // Use darkMode from ThemeContext (controlled by Navbar)
  const { darkMode } = useContext(ThemeContext);
  // Show subscribe input only after clicking button
  const [showSubscribe, setShowSubscribe] = useState(false);

  const handleSubscribe = async () => {
    setLoading(true);
    setMessage('');
    try {
      const response = await axios.post('https://online-news-platform-backend.onrender.com/api/subscribe', { email });

      if (response.status === 200) {
        setSubscribed(true);
        setMessage(' Thanks for subscribing!');
      }
    } catch (err) {
      if (err.response) {
        if (err.response.status === 403) {
          setMessage(' Please register first to subscribe.');
        } else if (err.response.status === 400) {
          setMessage(' You have already subscribed.');
        } else {
          setMessage(' Something went wrong. Try again later.');
        }
      } else {
        setMessage(' Could not connect to the server.');
      }
    }
    setLoading(false);
  };

  return (
    <div className={`relative p-6 w-full max-w-md mx-auto flex flex-col justify-center items-center border ${darkMode ? 'bg-gray-900 border-gray-700' : 'bg-white border-gray-200'}`}>
      <h2 className="text-gray-900 dark:text-white text-2xl font-bold mb-4 text-center tracking-tight">
        Subscribe for Latest News
      </h2>

      <div className="w-full z-10">
        {subscribed ? (
          <p className={`text-center text-lg font-semibold ${darkMode ? 'text-green-400' : 'text-green-600'}`}>{message}</p>
        ) : (
          <>
            {!showSubscribe && (
              <div className="mt-4 text-center">
                <button
                  onClick={() => setShowSubscribe(true)}
                  className="font-semibold px-5 py-2 rounded-sm bg-accent hover:bg-accent-dark text-white transition-colors duration-200"
                >
                  Subscribe with email
                </button>
              </div>
            )}
            {showSubscribe && (
              <div className="flex flex-col gap-4 items-center justify-center mb-2 w-full mt-2">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className={`p-3 border rounded-sm w-full focus:outline-none focus:ring-1 focus:ring-accent ${darkMode ? 'border-gray-700 bg-gray-800 text-gray-100' : 'border-gray-300 bg-white text-gray-800'}`}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
                <button
                  onClick={handleSubscribe}
                  disabled={loading || !email}
                  className={`w-full py-3 rounded-sm font-bold text-lg transition-colors duration-200 ${
                    loading || !email
                      ? darkMode
                        ? 'bg-gray-700 text-gray-400 cursor-not-allowed'
                        : 'bg-gray-300 text-gray-400 cursor-not-allowed'
                      : darkMode
                        ? 'bg-accent hover:bg-accent-dark text-white'
                        : 'bg-accent hover:bg-accent-dark text-white'
                  }`}
                >
                  {loading ? 'Subscribing...' : 'Subscribe'}
                </button>
              </div>
            )}
            {message && <p className={`text-center font-medium mt-2 ${darkMode ? 'text-red-400' : 'text-red-500'}`}>{message}</p>}
          </>
        )}
      </div>
    </div>
  );
};

export default SubscriptionPage;
