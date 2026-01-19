
// Import React
import React from 'react';

// Import the main Calculator component
import Calculator from './Calculator';

// Import the app CSS file for global styles
import './App.css';

// App Component — this is the root component of your application
function App() {
  return (
    <>
      {/* Main Heading */}
      <h1 className="app-title">React Calculator</h1>

      {/* Calculator Component (where all the logic lives) */}
      <Calculator />

      {/* Small footer text */}
      <p className="footer-text">Built with ❤️ using React + Vite</p>
      <navbar/>
    </>
  );
}

// Export App so main.jsx can render it
export default App;
