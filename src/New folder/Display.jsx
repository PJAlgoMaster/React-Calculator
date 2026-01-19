// Import React so we can use JSX (HTML-like syntax)
import React from 'react';
import './Display.css';

// Display Component
// This component shows the current input or result on the calculator screen.
function Display({ value }) {
  return (
    // A div (box) that represents the calculator screen.
    // The class 'calculator-display' is used for CSS styling.
    <div className="calculator-display">
      {/* Show the value passed from the parent (Calculator.jsx)
          If no value is given (empty), show '0' by default */}
      {value || '0'}
    </div>
  );
}

// Export the component so it can be imported in other files (like Calculator.jsx)
export default Display;
