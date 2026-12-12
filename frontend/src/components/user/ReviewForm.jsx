import React, { useState, useContext } from 'react';
import { ThemeContext } from './Context/ThemeContext';

const ReviewForm = () => {
  const { darkMode } = useContext(ThemeContext);
  const [name, setName] = useState('');
  const [rating, setRating] = useState('');
  const [comment, setComment] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState({ type: '', message: '' });

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!rating) {
      setStatus({ type: 'error', message: 'Please select a rating.' });
      return;
    }

    setSubmitting(true);
    setStatus({ type: '', message: '' });

    try {
      const response = await fetch('https://online-news-platform-backend.onrender.com/api/comments', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ name, rating, comment }),
      });

      const data = await response.json();

      if (response.ok) {
        setStatus({ type: 'success', message: 'Thank you. Your review has been submitted.' });
        setName('');
        setRating('');
        setComment('');
      } else {
        setStatus({ type: 'error', message: data.message || 'Unable to submit your review.' });
      }
    } catch (error) {
      console.error('Error:', error);
      setStatus({ type: 'error', message: 'Unable to connect. Please try again.' });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className={`min-h-[calc(100vh-160px)] px-4 py-10 ${darkMode ? 'bg-gray-900' : 'bg-gray-50'}`}>
      <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-[0.8fr_1.2fr] border bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-700">
        <aside className="p-6 sm:p-8 bg-ink text-white">
          <svg className="w-10 h-10 text-accent mb-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.8}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.77 9.77 0 01-4-.84L3 21l1.84-5A7.68 7.68 0 013 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
          </svg>
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-accent">Reader feedback</p>
          <h1 className="mt-3 text-3xl font-bold leading-tight">Share your experience with NewsAlpha.</h1>
          <p className="mt-4 text-sm leading-6 text-gray-300">
            Your feedback helps us improve news coverage, readability and the overall reader experience.
          </p>
          <div className="mt-8 pt-6 border-t border-gray-700">
            <p className="text-sm font-semibold">What happens next?</p>
            <p className="mt-2 text-sm leading-6 text-gray-400">Reviews are checked before publication and help shape future improvements.</p>
          </div>
        </aside>

        <section className="p-6 sm:p-8">
          <div className="mb-6">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Write a review</h2>
            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">All fields marked with * are required.</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label htmlFor="reviewer-name" className="block text-sm font-semibold mb-2 text-gray-700 dark:text-gray-200">
                Your name *
              </label>
              <input
                type="text"
                id="reviewer-name"
                name="name"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your name"
                className={`w-full px-4 py-3 border rounded-sm focus:outline-none focus:ring-1 focus:ring-accent ${darkMode ? 'bg-gray-800 border-gray-600 text-white placeholder-gray-400' : 'bg-white border-gray-300 text-gray-900 placeholder-gray-400'}`}
              />
            </div>

            <fieldset>
              <legend className="text-sm font-semibold mb-2 text-gray-700 dark:text-gray-200">Your rating *</legend>
              <div className="flex gap-2 items-center" role="radiogroup">
              {[5, 4, 3, 2, 1].map((star) => (
                <React.Fragment key={star}>
                  <input
                    type="radio"
                    id={`star${star}`}
                    name="rating"
                    value={star}
                    checked={rating === String(star)}
                    onChange={() => setRating(String(star))}
                    className="sr-only"
                  />
                  <label
                    htmlFor={`star${star}`}
                    className={`cursor-pointer text-3xl transition-colors duration-200 ${rating >= star ? 'text-accent' : (darkMode ? 'text-gray-600' : 'text-gray-300')}`}
                  >
                    ★
                  </label>
                </React.Fragment>
              ))}
              </div>
            </fieldset>

            <div>
              <label htmlFor="comment" className="block text-sm font-semibold mb-2 text-gray-700 dark:text-gray-200">
                Your comments *
              </label>
              <textarea
                id="comment"
                name="comment"
                rows="4"
                required
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="Tell us what you liked or what we can improve..."
                className={`w-full px-4 py-3 border rounded-sm resize-y focus:outline-none focus:ring-1 focus:ring-accent ${darkMode ? 'bg-gray-800 border-gray-600 text-white placeholder-gray-400' : 'bg-white border-gray-300 text-gray-900 placeholder-gray-400'}`}
              ></textarea>
            </div>

            {status.message && (
              <p role="status" className={`text-sm font-medium ${status.type === 'success' ? 'text-green-600 dark:text-green-400' : 'text-accent'}`}>
                {status.message}
              </p>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="w-full sm:w-auto px-6 py-3 rounded-sm text-sm font-bold text-white bg-accent hover:bg-accent-dark disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors duration-200"
            >
              {submitting ? 'Submitting...' : 'Submit review'}
            </button>
          </form>
        </section>
      </div>
    </div>
  );
};

export default ReviewForm;
