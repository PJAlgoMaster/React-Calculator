// Import React and the useState hook for managing state
import React, { useState } from 'react';
import './Calculator.css';

// Import Display and Button components
import Display from './Display';
import Button from './Button';

// Define all the calculator buttons in order
const buttonValues = [
  ['C', '+/-', '%', '/'],
  ['7', '8', '9', 'x'],
  ['4', '5', '6', '-'],
  ['1', '2', '3', '+'],
  ['0', '.', '='],
];

// Main Calculator component
function Calculator() {
  // 'input' stores what appears on the calculator screen
  const [input, setInput] = useState('0');

  // Function that runs whenever any button is clicked
  const handleClick = (value) => {

    // If "C" is pressed → clear the screen
    if (value === 'C') {
      setInput('0');
      return;
    }

    // If "=" is pressed → calculate the result
    if (value === '=') {
      // Replace 'x' with '*' to make it a valid math operator
      const sanitizedInput = input.replace(/x/g, '*');

      // Use eval() to calculate the expression directly
      // Note: eval() can cause errors if input is invalid,
      // but we are keeping it simple for learning purposes
      const result = eval(sanitizedInput);

      // Show the calculated result on the screen
      setInput(result.toString());
      return;
    }

    // If "+/-" is pressed → change the sign of the number
    if (value === '+/-') {
      if (input !== '0' && input !== 'Error') {
        // If number starts with '-', remove it; otherwise, add '-'
        setInput((prev) =>
          prev.startsWith('-') ? prev.substring(1) : '-' + prev
        );
      }
      return;
    }

    // If "%" is pressed → convert current number to percentage
    if (value === '%') {
      if (input !== '0' && input !== 'Error') {
        const num = parseFloat(input);
        setInput((num / 100).toString());
      }
      return;
    }

    // Default case: add new button value to current input

    // If the screen shows '0', replace it with new number (not for operators)
    if (input === '.' && !['.', '/', 'x', '-', '+'].includes(value)) {
      setInput(value);
    }
    // Prevent adding two decimal points in a row (e.g., "5..")
    else if (value === '.' && input.endsWith('.')) {
      return;
    }
    // Otherwise → append new value to existing input
    else {
      setInput((prev) => prev + value);
    }
  };

  return (
    // The main container for the calculator layout
    <div className="calculator-grid">
      {/* Display component shows the current input or result */}
      <Display value={input} />

      {/* Create all the buttons dynamically using map() */}
      {buttonValues.flat().map((btn, i) => {
        // Choose special colors for operator or utility buttons
        const buttonClass = ['/', 'x', '-', '+', '='].includes(btn)
          ? 'operator'
          : btn === 'C' || btn === '+/-' || btn === '%'
          ? 'utility'
          : '';

        // Render the Button component for each key
        return (
          <Button
            key={i}
            value={btn}
            onClick={handleClick}  // When clicked, call handleClick()
            className={buttonClass} // Add correct CSS class
          />
        );
      })}
    </div>
  );
}

// Export Calculator so it can be used in App.jsx
export default Calculator;
