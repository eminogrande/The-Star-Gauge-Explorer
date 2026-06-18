import { CHAR_GRID, GRID_SIZE } from '../constants';
import { Coordinate } from '../types';

// Helper for random integers
const rand = (min: number, max: number) => Math.floor(Math.random() * (max - min + 1)) + min;

// --- CORE ALGORITHMS ---

export const extractLinear = (isHorizontal: boolean, reverse: boolean) => {
  const size = GRID_SIZE;
  const index = rand(0, size - 1); // Random Row or Col index
  
  const coords: Coordinate[] = [];
  // Take full line (29 chars)
  for(let i=0; i<size; i++) { 
      coords.push(isHorizontal ? {row: index, col: i} : {row: i, col: index});
  }
  
  if (reverse) coords.reverse();
  
  // Trim to 28 chars (standard 4-line x 7-char poem structure)
  const finalCoords = coords.slice(0, 28);
  
  const dirStr = reverse 
      ? (isHorizontal ? "Right-to-Left" : "Bottom-to-Top") 
      : (isHorizontal ? "Left-to-Right" : "Top-to-Bottom");
  
  const typeStr = isHorizontal ? `Row ${index+1}` : `Col ${index+1}`;
  
  return {
      coords: finalCoords,
      desc: `${typeStr} (${dirStr})`
  };
};

export const extractOuterRing = (clockwise: boolean) => {
  // 1. Construct the full perimeter path (112 chars)
  const fullRing: Coordinate[] = [];
  const size = GRID_SIZE;
  
  // Top Row (L->R)
  for(let i=0; i<size; i++) fullRing.push({row: 0, col: i});
  // Right Col (T->B) - start from 1 to avoid duplicate corner
  for(let i=1; i<size; i++) fullRing.push({row: i, col: size-1});
  // Bottom Row (R->L)
  for(let i=size-2; i>=0; i--) fullRing.push({row: size-1, col: i});
  // Left Col (B->T)
  for(let i=size-2; i>0; i--) fullRing.push({row: i, col: 0});

  // 2. Randomize starting point 
  const startIndex = rand(0, fullRing.length - 1);
  
  const poemCoords: Coordinate[] = [];
  // Standard poem length 28 chars
  const poemLength = 28;

  for (let i = 0; i < poemLength; i++) {
      let idx;
      if (clockwise) {
          idx = (startIndex + i) % fullRing.length;
      } else {
          idx = (startIndex - i + fullRing.length) % fullRing.length;
      }
      poemCoords.push(fullRing[idx]);
  }

  const direction = clockwise ? "Clockwise" : "Counter-Clockwise";
  const startChar = CHAR_GRID[poemCoords[0].row][poemCoords[0].col];
  
  return {
      coords: poemCoords,
      desc: `Outer Circle (${direction}), starting at '${startChar}'`
  };
};

export const extractDiagonal = (isAnti: boolean, reverse: boolean) => {
  let coords: Coordinate[] = [];
  for(let i=0; i<GRID_SIZE; i++) {
      if (!isAnti) {
          coords.push({row: i, col: i}); // Top-Left to Bottom-Right
      } else {
          coords.push({row: i, col: GRID_SIZE - 1 - i}); // Top-Right to Bottom-Left
      }
  }
  
  if (reverse) {
      coords.reverse();
  }
  
  return {
      coords,
      desc: `${isAnti ? 'Anti-Diagonal' : 'Main Diagonal'} (${reverse ? 'Bottom-Up' : 'Top-Down'})`
  };
};

export const extractSpiral = (outwards: boolean) => {
    const center = Math.floor(GRID_SIZE / 2); // 14
    const coords: Coordinate[] = [];
    
    // Start at center
    let r = center;
    let c = center;
    coords.push({row: r, col: c});
    
    // Standard Spiral directions: Right, Down, Left, Up
    // Note: In matrix, Right is col+1, Down is row+1, Left is col-1, Up is row-1
    const dr = [0, 1, 0, -1]; 
    const dc = [1, 0, -1, 0];
    
    let step = 1;      // Length of current side
    let dirIdx = 0;    // Current direction index
    let stepsTaken = 0; // Steps taken in current side
    
    // Generate ~49 chars (7x7 area)
    const totalChars = 49;
    
    while (coords.length < totalChars) {
        // We perform the step length twice (once for horizontal, once for vertical)
        for (let i = 0; i < 2; i++) {
            for (let j = 0; j < step; j++) {
                if (coords.length >= totalChars) break;
                
                r += dr[dirIdx];
                c += dc[dirIdx];
                
                // Safety check
                if (r >= 0 && r < GRID_SIZE && c >= 0 && c < GRID_SIZE) {
                    coords.push({row: r, col: c});
                }
            }
            dirIdx = (dirIdx + 1) % 4; // Change direction
        }
        step++; // Increase step length after every 2 directions
    }

    if (!outwards) coords.reverse();

    return {
        coords,
        desc: `Central Spiral (${outwards ? 'Outwards' : 'Inwards'})`
    };
}

export const extractRandomSurprise = () => {
    // Pick a random cell
    const startR = rand(0, GRID_SIZE - 1);
    const startC = rand(0, GRID_SIZE - 1);
    
    // Pick a random direction with explicit descriptions
    const directions = [
        { dr: 0, dc: 1, text: "Horizontal (Left → Right)" },
        { dr: 0, dc: -1, text: "Horizontal (Right ← Left)" },
        { dr: 1, dc: 0, text: "Vertical (Top ↓ Bottom)" },
        { dr: -1, dc: 0, text: "Vertical (Bottom ↑ Top)" },
        { dr: 1, dc: 1, text: "Diagonal (Top-Left ↘ Bottom-Right)" },
        { dr: -1, dc: -1, text: "Diagonal (Bottom-Right ↖ Top-Left)" },
        { dr: 1, dc: -1, text: "Anti-Diagonal (Top-Right ↙ Bottom-Left)" },
        { dr: -1, dc: 1, text: "Anti-Diagonal (Bottom-Left ↗ Top-Right)" }
    ];
    
    const dir = directions[rand(0, directions.length - 1)];
    const { dr, dc, text } = dir;
    
    const coords: Coordinate[] = [];
    const length = 28; // Standard 4-line poem
    
    for(let i=0; i<length; i++) {
        const r = startR + (dr * i);
        const c = startC + (dc * i);
        if (r >= 0 && r < GRID_SIZE && c >= 0 && c < GRID_SIZE) {
            coords.push({row: r, col: c});
        } else {
            break;
        }
    }

    // Filter: If poem is too short (hit a wall immediately), try again
    if (coords.length < 14) return extractRandomSurprise();

    return {
        coords,
        desc: `Random Discovery: ${text} starting at Row ${startR+1}, Col ${startC+1}`
    };
};

export const extractCross = (row: number, col: number) => {
    const coords: Coordinate[] = [];
    // Horizontal
    for(let c=Math.max(0, col-3); c<=Math.min(GRID_SIZE-1, col+3); c++) {
        coords.push({row, col: c});
    }
    return {
        coords,
        desc: `Intersection at Row ${row+1}, Col ${col+1}`
    };
};

export const getPoemText = (coords: Coordinate[]) => {
    return coords.map(c => CHAR_GRID[c.row][c.col]).join('');
};

// --- SHOWCASE GENERATOR ---
export interface ShowcaseItem {
    id: string;
    label: string;
    coords: Coordinate[];
    desc: string;
    text: string;
}

export const generateShowcaseData = (): ShowcaseItem[] => {
    const definitions = [
        // Horizontal
        { id: 'h_lr', label: 'Horizontal (Left → Right)', fn: () => extractLinear(true, false) },
        { id: 'h_rl', label: 'Horizontal (Right ← Left)', fn: () => extractLinear(true, true) },
        
        // Vertical
        { id: 'v_tb', label: 'Vertical (Top ↓ Bottom)', fn: () => extractLinear(false, false) },
        { id: 'v_bt', label: 'Vertical (Bottom ↑ Top)', fn: () => extractLinear(false, true) },
        
        // Diagonals
        { id: 'd_main', label: 'Diagonal (Main ↘)', fn: () => extractDiagonal(false, false) },
        { id: 'd_rev', label: 'Diagonal (Main Rev ↖)', fn: () => extractDiagonal(false, true) },
        { id: 'ad_main', label: 'Anti-Diagonal (↙)', fn: () => extractDiagonal(true, false) },
        { id: 'ad_rev', label: 'Anti-Diagonal (Rev ↗)', fn: () => extractDiagonal(true, true) },
        
        // Rings
        { id: 'outer_cw', label: 'Outer Ring (Clockwise)', fn: () => extractOuterRing(true) },
        { id: 'outer_ccw', label: 'Outer Ring (Counter-CW)', fn: () => extractOuterRing(false) },
        
        // Spiral
        { id: 'spiral_out', label: 'Center Spiral (Outwards)', fn: () => extractSpiral(true) },
        { id: 'spiral_in', label: 'Center Spiral (Inwards)', fn: () => extractSpiral(false) },
    ];

    return definitions.map(def => {
        const extracted = def.fn();
        return {
            id: def.id,
            label: def.label,
            coords: extracted.coords,
            desc: extracted.desc,
            text: getPoemText(extracted.coords)
        };
    });
};