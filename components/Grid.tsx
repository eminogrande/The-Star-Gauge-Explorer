import React, { useEffect, useState } from 'react';
import { CHAR_GRID, GRID_SIZE, getCellColor } from '../constants';
import { Coordinate } from '../types';

interface GridProps {
  activeCoordinates: Coordinate[];
  onCellClick: (row: number, col: number) => void;
}

const Grid: React.FC<GridProps> = ({ activeCoordinates, onCellClick }) => {
  const [tickerIndex, setTickerIndex] = useState(0);

  // Animation effect: loop through the active coordinates to simulate reading flow
  useEffect(() => {
    if (activeCoordinates.length === 0) {
      setTickerIndex(-1);
      return;
    }

    // Reset to start
    setTickerIndex(0);

    const interval = setInterval(() => {
      setTickerIndex((prev) => (prev + 1) % activeCoordinates.length);
    }, 350); // Speed of the ticker

    return () => clearInterval(interval);
  }, [activeCoordinates]);

  // Helper: Find index in the active path (-1 if not active)
  const getActiveIndex = (r: number, c: number) => {
    return activeCoordinates.findIndex((coord) => coord.row === r && coord.col === c);
  };

  return (
    // Wrapper defines the container context for text sizing
    <div 
        className="relative w-full"
        style={{
            // Maintain square aspect ratio based on width
            aspectRatio: '1 / 1',
            // Define container query context
            containerType: 'size',
        }}
    >
      <div 
          className="grid h-full w-full gap-px bg-stone-300" // stone-300 acts as grid lines via gap
          style={{ 
              gridTemplateColumns: `repeat(${GRID_SIZE}, 1fr)`,
              gridTemplateRows: `repeat(${GRID_SIZE}, 1fr)`,
          }}
      >
        {CHAR_GRID.map((row, rowIndex) => (
          <React.Fragment key={rowIndex}>
            {row.map((char, colIndex) => {
              const pathIndex = getActiveIndex(rowIndex, colIndex);
              const isActive = pathIndex !== -1;
              const isCurrentTicker = isActive && pathIndex === tickerIndex;
              const colorClass = getCellColor(rowIndex, colIndex);
              
              return (
                <div
                  key={`${rowIndex}-${colIndex}`}
                  onClick={() => onCellClick(rowIndex, colIndex)}
                  className={`
                    flex items-center justify-center
                    leading-none cursor-pointer transition-all duration-300
                    font-chinese select-none
                    ${isCurrentTicker 
                        ? 'bg-yellow-300 text-red-900 font-bold z-20 scale-125 shadow-xl ring-2 ring-red-600 rounded-sm'
                        : isActive 
                            ? 'bg-red-900 text-white font-bold z-10 scale-105 opacity-100' 
                            : `${colorClass} bg-[#e8e4d9] hover:bg-white hover:z-10 hover:scale-110 hover:shadow-sm`
                    }
                    ${activeCoordinates.length > 0 && !isActive ? 'opacity-30 grayscale-[0.8] blur-[0.2px]' : ''}
                  `}
                  style={{
                      // Increased font size significantly
                      fontSize: '3.15cqmin' 
                  }}
                >
                  {char}
                </div>
              );
            })}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
};

export default Grid;