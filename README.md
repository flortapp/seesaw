# 🎢 Seesaw Simulation

A visual seesaw (teeter-totter) simulation built with pure JavaScript, HTML, and CSS.

## 🎯 Features

- **Physics-based simulation**: Realistic torque calculations
- **Interactive**: Click anywhere on the seesaw to drop weighted objects
- **Smooth animations**: CSS transforms with JavaScript animation loop
- **State persistence**: LocalStorage saves your progress
- **Responsive UI**: Clean, modern interface

## 🚀 Getting Started

1. Clone the repository
2. Open `index.html` in your browser
3. Click on the seesaw plank to drop objects!

## 🧮 Physics

The simulation uses real physics principles:

- **Torque**: `τ = weight × distance`
- **Balance**: When `leftTorque = rightTorque`, the seesaw is balanced
- **Tilt angle**: `angle = clamp((rightTorque - leftTorque) / 10, -30°, +30°)`

## 📁 Project Structure

```
seesaw/
├── index.html          # Main HTML file
├── css/
│   └── styles.css      # All styles
├── js/
│   ├── constants.js    # Configuration constants
│   ├── state.js        # Application state management
│   ├── storage.js      # LocalStorage operations
│   ├── physics.js      # Physics calculations
│   ├── renderer.js     # DOM manipulation & rendering
│   ├── events.js       # Event handlers
│   └── main.js         # Application entry point
└── README.md
```

## 🎨 Design Decisions

- **Modular architecture**: Each JS file has a single responsibility
- **No frameworks**: Pure vanilla JavaScript for maximum control
- **CSS-only styling**: No canvas, all visual elements are DOM nodes
- **Smooth animations**: `requestAnimationFrame` for 60fps updates

## ⚠️ Trade-offs & Limitations

- [To be filled during development]

## 🤖 AI Assistance

- [To be documented - which parts used AI assistance]

## 📜 License

MIT License
