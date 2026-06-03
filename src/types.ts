export interface ClueData {
  number: number;
  row: number;
  col: number;
  answer: string;
  clue: string;
}

export interface PuzzleData {
  size: number;
  grid: string[][];
  across: ClueData[];
  down: ClueData[];
}

export type Direction = "across" | "down";

export interface CellPosition {
  row: number;
  col: number;
}
