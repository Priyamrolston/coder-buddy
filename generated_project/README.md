# Project Title

A simple web-based calculator built with HTML, CSS, and JavaScript.

![Screenshot Placeholder](path/to/screenshot.png)

## Tech Stack
- **HTML** – Structure of the calculator UI.
- **CSS** – Styling and layout.
- **JavaScript** – Interactive functionality and logic.

## Installation

1. Clone the repository:  
   ```bash
   git clone https://github.com/yourusername/your-repo.git
   ```
2. Navigate to the project folder:  
   ```bash
   cd your-repo
   ```
3. Open `index.html` in any modern web browser.

## Usage Guide

### Basic Operation
- **Click Buttons**: Use the mouse to click any number or operator button.
- **Keyboard Shortcuts**:  
  - Numbers: `0–9`  
  - Decimal point: `.`  
  - Operators: `+`, `-`, `*`, `/`  
  - Execute calculation: `Enter` or `=` button  
  - Delete last entry: `Backspace` (or the ← button)  
  - Clear all: `Escape` (or the `C` button)

### Special Functions
- **Clear (C)**: Resets the entire calculator display and internal state.
- **Backspace (←)**: Removes the most recent digit or operator from the current entry.

## Development Notes

- **index.html** – Contains the markup for the calculator layout, including display and button elements.
- **styles.css** – Defines visual appearance, grid layout, button styling, and responsive behavior.
- **script.js** – Handles event listeners for clicks and key presses, performs arithmetic operations, updates the display, and manages state (current input, previous value, selected operator).

### Interaction Flow
1. User input (click or key press) triggers an event in `script.js`.
2. The script updates the calculator’s internal state.
3. The display element in `index.html` is refreshed to reflect the new state.
4. CSS automatically styles any changes (e.g., button active states).

### Extending Functionality
- **Add scientific functions**: Extend `script.js` with new operation handlers (e.g., `sin`, `cos`, `log`) and add corresponding buttons in `index.html`.
- **Theme support**: Create additional CSS classes for dark/light themes and toggle them via JavaScript.
- **Persist history**: Store past calculations in `localStorage` and display them in a new panel.

## License

[Insert License Here]