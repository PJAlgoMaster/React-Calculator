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

    // 1️⃣ Clear button
    if (value === 'C') {
      setInput('0');
      return;
    }

    // 2️⃣ Equal button → calculate result
    if (value === '=') {
      try {
        const sanitizedInput = input.replace(/x/g, '*'); // replace x with *
        const result = eval(sanitizedInput); // evaluate
        setInput(result.toString());
      } catch {
        setInput('Error'); // if invalid input
      }
      return;
    }

    // 3️⃣ Change sign (+/-)
    if (value === '+/-') {
      if (input !== '0' && input !== 'Error') {
        // if starts with '-', remove it; otherwise add '-'
        setInput((prev) =>
          prev.startsWith('-') ? prev.slice(1) : '-' + prev
        );
      }
      return;
    }

    // 4️⃣ Percentage conversion
    if (value === '%') {
      if (input !== '0' && input !== 'Error') {
        const num = parseFloat(input);
        setInput((num / 100).toString());
      }
      return;
    }

    // 5️⃣ Prevent invalid decimal use (e.g., "5..")
    if (value === '.' && input.endsWith('.')) {
      return;
    }

    // 6️⃣ Prevent multiple operators in a row (e.g., "5++" or "5x/")
    if (['/', 'x', '-', '+'].includes(value)) {
      if (['/', 'x', '-', '+'].includes(input.slice(-1))) {
        // Replace the last operator instead of adding new one
        setInput((prev) => prev.slice(0, -1) + value);
        return;
      }
    }

    // 7️⃣ Replace starting 0 (avoid things like "05")
    if (input === '0' && !['.', '/', 'x', '-', '+'].includes(value)) {
      setInput(value);
      return;
    }

    // 8️⃣ Default case: add new value
    setInput((prev) => prev + value);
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
            onClick={() => handleClick(btn)}  // ✅ Fix: ensure correct function call
            className={buttonClass}          // Add correct CSS class
          />
        );
      })}
    </div>
  );
}

// Export Calculator so it can be used in App.jsx
export default Calculator;
