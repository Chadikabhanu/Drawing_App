function Toolbar({ tool, setTool, color, setColor, brushSize, setBrushSize, onClear, onUndo, onSave, onExport }) {
  const tools = [
    { id: 'pen', label: 'Pen' },
    { id: 'eraser', label: 'Eraser' },
    { id: 'line', label: 'Line' },
    { id: 'rectangle', label: 'Rectangle' },
  ];

  return (
    <div className="p-4 bg-white shadow-md flex gap-6 items-center flex-wrap">
      {/* Tool buttons */}
      <div className="flex gap-2">
        {tools.map(({ id, label }) => (
          <button
            key={id}
            data-testid={`tool-${id}`}
            onClick={() => setTool(id)}
            className={`px-3 py-1.5 rounded-md text-sm font-medium border transition-colors ${
              tool === id
                ? 'bg-blue-600 text-white border-blue-600'
                : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-100'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {/* Clear + Undo */}
      <div className="flex gap-2">
        <button
          data-testid="clear-canvas-button"
          onClick={onClear}
          className="px-3 py-1.5 rounded-md text-sm font-medium border border-red-300 text-red-600 hover:bg-red-50"
        >
          Clear
        </button>
        <button
          data-testid="undo-button"
          onClick={onUndo}
          className="px-3 py-1.5 rounded-md text-sm font-medium border border-gray-300 text-gray-700 hover:bg-gray-100"
        >
          Undo
        </button>
      </div>

      {/* Save + Export */}
      <div className="flex gap-2">
        <button
          data-testid="save-storage-button"
          onClick={onSave}
          className="px-3 py-1.5 rounded-md text-sm font-medium border border-green-300 text-green-700 hover:bg-green-50"
        >
          Save
        </button>
        <button
          data-testid="export-png-button"
          onClick={onExport}
          className="px-3 py-1.5 rounded-md text-sm font-medium border border-blue-300 text-blue-700 hover:bg-blue-50"
        >
          Export PNG
        </button>
      </div>

      {/* Color picker */}
      <div className="flex items-center gap-2">
        <label htmlFor="color-picker" className="text-sm text-gray-600">
          Color
        </label>
        <input
          id="color-picker"
          data-testid="color-picker"
          type="color"
          value={color}
          onChange={(e) => setColor(e.target.value)}
          className="w-9 h-9 p-0 border border-gray-300 rounded-md cursor-pointer"
        />
      </div>

      {/* Brush size slider */}
      <div className="flex items-center gap-2">
        <label htmlFor="brush-size-slider" className="text-sm text-gray-600">
          Size
        </label>
        <input
          id="brush-size-slider"
          data-testid="brush-size-slider"
          type="range"
          min="1"
          max="50"
          value={brushSize}
          onChange={(e) => setBrushSize(Number(e.target.value))}
          className="w-32"
        />
        <span className="text-sm text-gray-500 w-6">{brushSize}</span>
      </div>
    </div>
  );
}

export default Toolbar;