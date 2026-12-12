import React, { Suspense, lazy, useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { AuthProvider } from './Auth/AuthContext';
import '@fortawesome/fontawesome-free/css/all.min.css';

// Lazy loaded components
const Login = lazy(() => import('./Auth/Login'));
const Register = lazy(() => import('./Auth/Register'));
const UserDashboard = lazy(() => import('./components/user/UserDashboard'));
const HomePage = lazy(() => import('./components/user/HomePage'));
const HighlightViewPage = lazy(() => import('./components/user/HighlightViewPage'));
const LatestNewsViewPage = lazy(() => import('./components/user/LatestNewsViewPage'));
const RecentHeadlineViewPage = lazy(() => import('./components/user/RecentHeadlineViewPage'));
const AllHighlightsPage = lazy(() => import('./components/user/AllHighlightsPage'));
const AllLatestNewsPage = lazy(() => import('./components/user/AllLatestNewsPage'));
const AllRecentHeadlinesPage = lazy(() => import('./components/user/AllRecentHeadlinesPage'));
const WeatherPage = lazy(() => import('./components/user/WeatherPage'));
const SubscriptionPage = lazy(() => import('./components/user/SubscriptionPage'));
const CategoryNewsPage = lazy(() => import('./components/user/CategoryNewsPage'));
const ReviewForm = lazy(() => import('./components/user/ReviewForm'));
const AboutUs = lazy(() => import('./components/user/AboutUs'));
const HelpPage = lazy(() => import('./components/user/HelpPage'));
const PrivacyPolicy = lazy(() => import('./components/user/PrivacyPolicy'));
const TermsOfService = lazy(() => import('./components/user/TermsOfService'));
const CookiePolicy = lazy(() => import('./components/user/CookiePolicy'));
const Disclaimer = lazy(() => import('./components/user/Disclaimer'));

const AdminDashboard = lazy(() => import('./components/admin/AdminDashboard'));
const HomepageAdmin = lazy(() => import('./components/admin/Homepage'));
const HighlightAdmin = lazy(() => import('./components/admin/Highlight'));
const HeadlineAdmin = lazy(() => import('./components/admin/Headline'));
const LatestHeadlinesAdmin = lazy(() => import('./components/admin/LatestHeadlines'));
const LiveUpdateAdmin = lazy(() => import('./components/admin/LiveUpdates'));
const PollAdmin = lazy(() => import('./components/admin/PollManager'));
const RecentNewsAdmin = lazy(() => import('./components/admin/RecentNews'));
const SpecialNewsAdmin = lazy(() => import('./components/admin/SpecialNews'));
const CommentAdmin = lazy(() => import('./components/admin/Comment'));
const UserAdmin = lazy(() => import('./components/admin/ManageUsers'));

const PageLoader = () => (
  <div className="min-h-screen flex items-center justify-center bg-white dark:bg-gray-900" role="status" aria-live="polite">
    <div className="flex items-center gap-3 text-gray-700 dark:text-gray-200">
      <span className="w-5 h-5 border-2 border-gray-300 border-t-accent rounded-full animate-spin" />
      <span className="text-sm font-medium">Loading NewsAlpha...</span>
    </div>
  </div>
);

const NotFound = () => (
  <main className="min-h-screen flex items-center justify-center px-4 bg-white dark:bg-gray-900">
    <div className="max-w-md text-center">
      <p className="text-sm font-bold uppercase tracking-wide text-accent">404 error</p>
      <h1 className="mt-2 text-3xl font-bold text-gray-900 dark:text-white">Page not found</h1>
      <p className="mt-3 text-gray-600 dark:text-gray-300">The page you requested does not exist or has moved.</p>
      <Link to="/" className="inline-block mt-6 px-5 py-2.5 bg-accent hover:bg-accent-dark text-white font-semibold rounded-sm">
        Go to homepage
      </Link>
    </div>
  </main>
);

function App() {
  const [showCookieBanner, setShowCookieBanner] = useState(false);

  useEffect(() => {
    const accepted = localStorage.getItem('cookiesAccepted');
    if (!accepted) {
      setShowCookieBanner(true);
    }
  }, []);

  const handleAcceptCookies = () => {
    localStorage.setItem('cookiesAccepted', 'true');
    setShowCookieBanner(false);
  };

  return (
    <AuthProvider>
      <Router>
          {showCookieBanner && (
            <div role="dialog" aria-label="Cookie consent" className="fixed bottom-0 left-0 w-full z-50 flex items-center justify-center bg-ink text-white p-4 shadow-lg">
              <div className="max-w-2xl w-full flex flex-col sm:flex-row items-center justify-between gap-4">
                <span className="text-sm font-medium">We use cookies to improve your experience. By using NewsAlpha, you accept our <a href='/user/dashboard/cookie-policy' className='underline font-semibold'>Cookie Policy</a>.</span>
                <button
                  onClick={handleAcceptCookies}
                  className="px-5 py-2 rounded-sm bg-accent text-white font-bold hover:bg-accent-dark transition-colors"
                >
                  Accept
                </button>
              </div>
            </div>
          )}
          <Suspense fallback={<PageLoader />}>
            <Routes>
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />

              <Route path="/" element={<UserDashboard />}>
                <Route index element={<HomePage />} />
              </Route>

              <Route path="/user/dashboard" element={<UserDashboard />}>
                <Route index element={<HomePage />} />
                <Route path="articleviewpage" element={<HighlightViewPage />} />
                <Route path="latestnewsview" element={<LatestNewsViewPage />} />
                <Route path="headlineview" element={<RecentHeadlineViewPage />} />
                <Route path="allhighlightnews" element={<AllHighlightsPage />} />
                <Route path="all-latestnews" element={<AllLatestNewsPage />} />
                <Route path="all-headlines" element={<AllRecentHeadlinesPage />} />
                <Route path="weatherModal" element={<WeatherPage />} />
                <Route path="categorynewspage" element={<CategoryNewsPage />} />
                <Route path="subscriptionpage" element={<SubscriptionPage />} />
                <Route path="review" element={<ReviewForm />} />
                <Route path="about" element={<AboutUs />} />
                <Route path="help" element={<HelpPage />} />
                <Route path="privacy-policy" element={<PrivacyPolicy />} />
                <Route path="terms" element={<TermsOfService />} />
                <Route path="cookie-policy" element={<CookiePolicy />} />
                <Route path="disclaimer" element={<Disclaimer />} />
              </Route>

              <Route path="/admin/dashboard" element={<AdminDashboard />}>
                <Route index element={<HomepageAdmin />} />
                <Route path="managehighlight" element={<HighlightAdmin />} />
                <Route path="manageheadline" element={<HeadlineAdmin />} />
                <Route path="manage-latestheadlines" element={<LatestHeadlinesAdmin />} />
                <Route path="manageliveupdate" element={<LiveUpdateAdmin />} />
                <Route path="managecomment" element={<CommentAdmin />} />
                <Route path="managepoll" element={<PollAdmin />} />
                <Route path="managerecentnews" element={<RecentNewsAdmin />} />
                <Route path="managespecialnews" element={<SpecialNewsAdmin />} />
                <Route path="manage-users" element={<UserAdmin />} />
              </Route>

              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
      </Router>
    </AuthProvider>
  );
}

export default App;
