# Interactive Drawing App

A browser-based drawing application built with React, Vite, and the HTML5 Canvas API. Supports freehand drawing, an eraser, adjustable brush size and color, undo history, saving artwork to Local Storage, a gallery of saved drawings, and PNG export.

## Features

- **Draw** with a pen tool using mouse input on an HTML5 canvas
- **Eraser** tool using `globalCompositeOperation: destination-out`
- **Color picker** and **brush size slider** to customize strokes
- **Undo** — steps back through a history stack of canvas snapshots
- **Clear** — wipes the canvas and resets history
- **Save** — persists the current drawing to `localStorage` under the `savedDrawings` key
- **Gallery** — displays all saved drawings as thumbnails; clicking one restores it to the canvas
- **Export** — downloads the current canvas as a PNG file

## Tech Stack

- React (Hooks: `useState`, `useRef`, `useEffect`, `forwardRef`, `useImperativeHandle`)
- Vite
- Tailwind CSS v3
- HTML5 Canvas API
- Browser Local Storage API

## Getting Started

### Prerequisites

- Node.js (v18 or higher recommended)
- npm

### Installation

```bash
npm install
```

### Run the development server

```bash
npm run dev
```

Then open the URL shown in the terminal (typically `http://localhost:5173`).

### Build for production

```bash
npm run build
```

## Project Structure