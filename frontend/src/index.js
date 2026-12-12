import React from 'react';
import ReactDOM from 'react-dom/client';
import './tailwind.generated.css';
import App from './App';
import { ThemeProvider } from './components/user/Context/ThemeContext';
import reportWebVitals from './reportWebVitals';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <ThemeProvider>
      <App />
    </ThemeProvider>
  </React.StrictMode>
);

reportWebVitals();
