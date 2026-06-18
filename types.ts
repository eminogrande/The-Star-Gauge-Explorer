export interface Coordinate {
  row: number;
  col: number;
}

export interface ExtractedPoem {
  text: string;
  pathName: string;
  coordinates: Coordinate[];
}

export interface TranslationResult {
  original: string;
  translation: string;
  pinyin: string;
  notes: string;
}

export enum ReadingMethod {
  OUTER_RING_CW = 'OUTER_RING_CW',
  OUTER_RING_CCW = 'OUTER_RING_CCW',
  DIAGONAL_MAIN = 'DIAGONAL_MAIN',
  DIAGONAL_ANTI = 'DIAGONAL_ANTI',
  CENTER_SPIRAL = 'CENTER_SPIRAL',
  BLOCK_PURPLE = 'BLOCK_PURPLE',
}