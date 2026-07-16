import { useState, useEffect } from 'react';

function Gallery({ onSelect, refreshTrigger }) {
  const [drawings, setDrawings] = useState([]);

  useEffect(() => {
    loadFromStorage();
  }, [refreshTrigger]);

  const loadFromStorage = () => {
    try {
      const saved = localStorage.getItem('savedDrawings');
      const parsed = saved ? JSON.parse(saved) : [];
      setDrawings(parsed);
    } catch (err) {
      console.error('Failed to load saved drawings:', err);
      setDrawings([]);
    }
  };

  if (drawings.length === 0) {
    return (
      <div
        data-testid="gallery-container"
        className="p-4 bg-white shadow-md rounded-md text-sm text-gray-500"
      >
        No saved drawings yet.
      </div>
    );
  }

  return (
    <div
      data-testid="gallery-container"
      className="p-4 bg-white shadow-md rounded-md flex gap-3 flex-wrap max-w-xs"
    >
      {drawings.map((dataUrl, index) => (
        <img
          key={index}
          src={dataUrl}
          data-testid={`gallery-item-${index}`}
          onClick={() => onSelect(dataUrl)}
          className="w-16 h-16 object-cover border border-gray-300 rounded-md cursor-pointer hover:ring-2 hover:ring-blue-500"
          alt={`Saved drawing ${index + 1}`}
        />
      ))}
    </div>
  );
}

export default Gallery;