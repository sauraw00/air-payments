import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import './index.css';

// Set JWT token in localStorage for API authentication
// This token will be automatically included in all API requests
const JWT_TOKEN = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiI2OTViOTM5ZmE2NmRhZmUzNDJlYjllNTciLCJtZXJjaGFudElkIjoibmV3LXRlc3QtODgiLCJnYXRld2F5UHJvdmlkZXIiOiI4OG1pZHMiLCJpYXQiOjE3Njc3ODY0NDUsImV4cCI6MTc2ODM5MTI0NX0.43dGuTmf1jhgTU5WuAlpWWGbW4f4bkR1mfX_hEDF6Kw';

// Set token in localStorage (will update on every app load)
localStorage.setItem('token', JWT_TOKEN);

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);