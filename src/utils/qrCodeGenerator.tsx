import React from 'react';

// Generates a deterministic QR-style 2D matrix pattern based on string hash
export const QRCodeSVG: React.FC<{
  value: string;
  size?: number;
  className?: string;
  color?: string;
  bgColor?: string;
}> = ({ value, size = 160, className = '', color = '#000000', bgColor = '#ffffff' }) => {
  // Simple fast pseudo-random hash generator for deterministic matrix pattern
  const generateMatrix = (str: string) => {
    const matrixSize = 25; // 25x25 QR grid
    const grid: boolean[][] = Array(matrixSize).fill(false).map(() => Array(matrixSize).fill(false));

    // Corner Finder Patterns (7x7)
    const drawFinder = (startX: number, startY: number) => {
      for (let r = 0; r < 7; r++) {
        for (let c = 0; c < 7; c++) {
          if (
            r === 0 || r === 6 || c === 0 || c === 6 || // Outer ring
            (r >= 2 && r <= 4 && c >= 2 && c <= 4)      // Inner 3x3 box
          ) {
            grid[startY + r][startX + c] = true;
          }
        }
      }
    };

    drawFinder(0, 0); // Top-left
    drawFinder(matrixSize - 7, 0); // Top-right
    drawFinder(0, matrixSize - 7); // Bottom-left

    // Timing lines
    for (let i = 8; i < matrixSize - 8; i++) {
      grid[6][i] = i % 2 === 0;
      grid[i][6] = i % 2 === 0;
    }

    // Seed data bits based on string characters
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
      hash = (hash << 5) - hash + str.charCodeAt(i);
      hash |= 0;
    }

    let seed = Math.abs(hash);
    const nextRand = () => {
      seed = (seed * 9301 + 49297) % 233280;
      return seed / 233280;
    };

    for (let r = 0; r < matrixSize; r++) {
      for (let c = 0; c < matrixSize; c++) {
        // Skip finder areas
        if (
          (r < 8 && c < 8) ||
          (r < 8 && c >= matrixSize - 8) ||
          (r >= matrixSize - 8 && c < 8) ||
          r === 6 || c === 6
        ) {
          continue;
        }
        grid[r][c] = nextRand() > 0.48;
      }
    }

    return { grid, matrixSize };
  };

  const { grid, matrixSize } = generateMatrix(value || 'GYM-PASS');
  const cellSize = size / matrixSize;

  return (
    <div className={`inline-block p-2 rounded-xl bg-white shadow-sm border border-neutral-200 dark:border-neutral-700 ${className}`}>
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        className="block"
        xmlns="http://www.w3.org/2000/svg"
      >
        <rect width={size} height={size} fill={bgColor} />
        {grid.map((row, r) =>
          row.map((cell, c) =>
            cell ? (
              <rect
                key={`${r}-${c}`}
                x={c * cellSize}
                y={r * cellSize}
                width={cellSize + 0.05}
                height={cellSize + 0.05}
                fill={color}
              />
            ) : null
          )
        )}
      </svg>
      <div className="text-center font-mono text-[10px] tracking-wider text-neutral-600 mt-1 uppercase font-semibold">
        {value}
      </div>
    </div>
  );
};
