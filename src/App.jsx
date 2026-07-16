import { useState, useRef } from 'react';
import Toolbar from './components/Toolbar';
import Canvas from './components/Canvas';
import Gallery from './components/Gallery';

function App() {
  const [tool, setTool] = useState('pen');
  const [color, setColor] = useState('#000000');
  const [brushSize, setBrushSize] = useState(5);
  const [galleryRefresh, setGalleryRefresh] = useState(0);
  const canvasActionsRef = useRef(null);

  const handleClear = () => canvasActionsRef.current?.clearCanvas();
  const handleUndo = () => canvasActionsRef.current?.undo();

  const handleSave = () => {
    const dataUrl = window.getCanvasDataURL();
    try {
      const saved = localStorage.getItem('savedDrawings');
      const drawings = saved ? JSON.parse(saved) : [];
      drawings.push(dataUrl);
      localStorage.setItem('savedDrawings', JSON.stringify(drawings));
      setGalleryRefresh((n) => n + 1); // triggers Gallery to re-read storage
    } catch (err) {
      console.error('Failed to save drawing:', err);
    }
  };

  const handleSelectFromGallery = (dataUrl) => {
    canvasActionsRef.current?.loadImage(dataUrl);
  };

  const handleExport = () => {
    const dataUrl = window.getCanvasDataURL();
    const link = document.createElement('a');
    link.href = dataUrl;
    link.download = 'my-drawing.png';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="flex flex-col h-screen bg-gray-50">
      <Toolbar
        tool={tool} setTool={setTool}
        color={color} setColor={setColor}
        brushSize={brushSize} setBrushSize={setBrushSize}
        onClear={handleClear}
        onUndo={handleUndo}
        onSave={handleSave}
        onExport={handleExport}
      />
      <main className="flex-grow flex justify-center items-center gap-4 p-4">
        <Canvas ref={canvasActionsRef} tool={tool} color={color} brushSize={brushSize} />
        <Gallery onSelect={handleSelectFromGallery} refreshTrigger={galleryRefresh} />
      </main>
    </div>
  );
}

export default App;