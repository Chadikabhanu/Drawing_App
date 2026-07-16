import { useRef, useEffect, forwardRef, useImperativeHandle } from 'react';

const Canvas = forwardRef(({ tool, color, brushSize }, ref) => {
  const canvasRef = useRef(null);
  const contextRef = useRef(null);
  const isDrawingRef = useRef(false);
  const historyRef = useRef([]); // stack of dataURLs for undo

  useEffect(() => {
    const canvas = canvasRef.current;
    const parent = canvas.parentElement;

    const dpr = window.devicePixelRatio || 1;
    canvas.width = parent.clientWidth * dpr;
    canvas.height = parent.clientHeight * dpr;

    const context = canvas.getContext('2d');
    context.scale(dpr, dpr);
    context.lineCap = 'round';
    context.lineJoin = 'round';
    contextRef.current = context;

    window.getCanvasDataURL = () => canvasRef.current.toDataURL('image/png');
  }, []);

  useEffect(() => {
    if (!contextRef.current) return;
    contextRef.current.strokeStyle = color;
    contextRef.current.lineWidth = brushSize;
    contextRef.current.globalCompositeOperation =
      tool === 'eraser' ? 'destination-out' : 'source-over';
  }, [tool, color, brushSize]);

  const getCoords = (e) => {
    const canvas = canvasRef.current;
    const rect = canvas.getBoundingClientRect();
    return { x: e.clientX - rect.left, y: e.clientY - rect.top };
  };

  const startDrawing = (e) => {
    const { x, y } = getCoords(e);
    contextRef.current.beginPath();
    contextRef.current.moveTo(x, y);
    isDrawingRef.current = true;
  };

  const draw = (e) => {
    if (!isDrawingRef.current) return;
    const { x, y } = getCoords(e);
    contextRef.current.lineTo(x, y);
    contextRef.current.stroke();
  };

  const stopDrawing = () => {
    if (!isDrawingRef.current) return;
    isDrawingRef.current = false;
    contextRef.current.closePath();
    historyRef.current.push(canvasRef.current.toDataURL());
  };

  // Helper: draw a saved snapshot back onto the canvas
  const restoreSnapshot = (dataUrl) => {
    const canvas = canvasRef.current;
    const context = contextRef.current;
    const dpr = window.devicePixelRatio || 1;
    const img = new Image();
    img.onload = () => {
      context.clearRect(0, 0, canvas.width / dpr, canvas.height / dpr);
      context.drawImage(img, 0, 0, canvas.width / dpr, canvas.height / dpr);
    };
    img.src = dataUrl;
  };

  // Expose imperative methods to parent (App) via ref
  useImperativeHandle(ref, () => ({
    clearCanvas: () => {
      const canvas = canvasRef.current;
      const dpr = window.devicePixelRatio || 1;
      contextRef.current.clearRect(0, 0, canvas.width / dpr, canvas.height / dpr);
      historyRef.current = [];
    },
    undo: () => {
      // Remove the current (most recent) stroke
      historyRef.current.pop();
      const previous = historyRef.current[historyRef.current.length - 1];
      const canvas = canvasRef.current;
      const dpr = window.devicePixelRatio || 1;
      if (previous) {
        restoreSnapshot(previous);
      } else {
        contextRef.current.clearRect(0, 0, canvas.width / dpr, canvas.height / dpr);
      }
    },
    loadImage: (dataUrl) => {
      restoreSnapshot(dataUrl);
      historyRef.current.push(dataUrl);
    },
  }));

  return (
    <canvas
      ref={canvasRef}
      data-testid="drawing-canvas"
      className="w-full h-full bg-white shadow-md rounded-md cursor-crosshair"
      onMouseDown={startDrawing}
      onMouseMove={draw}
      onMouseUp={stopDrawing}
      onMouseLeave={stopDrawing}
    />
  );
});

export default Canvas;