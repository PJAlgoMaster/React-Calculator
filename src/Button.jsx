// Import React so we can use JSX syntax (HTML-like code in JavaScript)
import React from 'react';
import './Button.css';

// Button Component (Reusable)
// This function creates a single calculator button that we can use multiple times.
function Button({ value, onClick, className = '' }) {

  // The component returns a button element.
  // - `classNamje` adds a CSS class for styling.
  // - `onClick` calls the function passed from the parent when clicked.
  // - `{value}` is the text shown inside the button.
  return (
    <button 
      className={`calculator-button ${className}`}  // Apply CSS classes
      onClick={() => onClick(value)}                 // When button is clicked, call onClick function and pass its value
    >
      {value}  {/* Display the button’s text/value here */}
    </button>
  );
}

// Export the component so it can be used in other files (like Calculator.jsx)
export default Button;
