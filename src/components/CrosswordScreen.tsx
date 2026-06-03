import React, { useState, useMemo, useCallback } from "react";
import { View, Text, StyleSheet, Dimensions, Alert } from "react-native";
import CrosswordGrid from "./CrosswordGrid";
import ClueBar from "./ClueBar";
import ClueList from "./ClueList";
import Keyboard from "./Keyboard";
import { loadPuzzle } from "./PuzzleLoader";
import { CellPosition, Direction, ClueData, PuzzleData } from "../types";

const CrosswordScreen: React.FC = () => {
  const puzzle = useMemo(() => loadPuzzle(), []);
  const { width: screenWidth, height: screenHeight } = Dimensions.get("window");

  const [userGrid, setUserGrid] = useState<string[][]>(() =>
    Array.from({ length: puzzle.size }, () => Array(puzzle.size).fill("")),
  );
  const [selectedCell, setSelectedCell] = useState<CellPosition | null>(null);
  const [direction, setDirection] = useState<Direction>("across");

  // Compute cell numbers
  const cellNumbers = useMemo(() => {
    const numbers: (number | null)[][] = Array.from(
      { length: puzzle.size },
      () => Array(puzzle.size).fill(null),
    );
    for (const clue of [...puzzle.across, ...puzzle.down]) {
      numbers[clue.row][clue.col] = clue.number;
    }
    return numbers;
  }, [puzzle]);

  // Find which clue a cell belongs to
  const findClueForCell = useCallback(
    (row: number, col: number, dir: Direction): ClueData | null => {
      const clues = dir === "across" ? puzzle.across : puzzle.down;
      for (const clue of clues) {
        const len = clue.answer.length;
        for (let i = 0; i < len; i++) {
          const r = dir === "across" ? clue.row : clue.row + i;
          const c = dir === "across" ? clue.col + i : clue.col;
          if (r === row && c === col) return clue;
        }
      }
      return null;
    },
    [puzzle],
  );

  // Get highlighted cells for active word
  const highlightedCells = useMemo((): CellPosition[] => {
    if (!selectedCell) return [];
    const clue = findClueForCell(selectedCell.row, selectedCell.col, direction);
    if (!clue) return [];
    const cells: CellPosition[] = [];
    for (let i = 0; i < clue.answer.length; i++) {
      const r = direction === "across" ? clue.row : clue.row + i;
      const c = direction === "across" ? clue.col + i : clue.col;
      cells.push({ row: r, col: c });
    }
    return cells;
  }, [selectedCell, direction, findClueForCell]);

  // Active clue
  const activeClue = useMemo((): ClueData | null => {
    if (!selectedCell) return null;
    return findClueForCell(selectedCell.row, selectedCell.col, direction);
  }, [selectedCell, direction, findClueForCell]);

  const onCellPress = useCallback(
    (row: number, col: number) => {
      if (puzzle.grid[row][col] === "") return; // black cell
      if (selectedCell?.row === row && selectedCell?.col === col) {
        // Toggle direction
        const newDir = direction === "across" ? "down" : "across";
        // Only toggle if there's a clue in that direction
        const clue = findClueForCell(row, col, newDir);
        if (clue) {
          setDirection(newDir);
        }
      } else {
        setSelectedCell({ row, col });
      }
    },
    [selectedCell, direction, findClueForCell, puzzle.grid],
  );

  const moveToNextCell = useCallback(
    (row: number, col: number, dir: Direction): CellPosition | null => {
      const nextRow = dir === "across" ? row : row + 1;
      const nextCol = dir === "across" ? col + 1 : col;
      if (nextRow >= puzzle.size || nextCol >= puzzle.size) return null;
      if (puzzle.grid[nextRow][nextCol] === "") return null;
      return { row: nextRow, col: nextCol };
    },
    [puzzle],
  );

  const moveToPrevCell = useCallback(
    (row: number, col: number, dir: Direction): CellPosition | null => {
      const prevRow = dir === "across" ? row : row - 1;
      const prevCol = dir === "across" ? col - 1 : col;
      if (prevRow < 0 || prevCol < 0) return null;
      if (puzzle.grid[prevRow][prevCol] === "") return null;
      return { row: prevRow, col: prevCol };
    },
    [puzzle],
  );

  const checkCompletion = useCallback(
    (grid: string[][]) => {
      for (let r = 0; r < puzzle.size; r++) {
        for (let c = 0; c < puzzle.size; c++) {
          if (puzzle.grid[r][c] !== "" && grid[r][c] !== puzzle.grid[r][c]) {
            return false;
          }
        }
      }
      return true;
    },
    [puzzle],
  );

  const onKeyPress = useCallback(
    (key: string) => {
      if (!selectedCell) return;
      const { row, col } = selectedCell;

      if (key === "BACKSPACE") {
        const newGrid = userGrid.map((r) => [...r]);
        if (newGrid[row][col] !== "") {
          newGrid[row][col] = "";
          setUserGrid(newGrid);
        } else {
          const prev = moveToPrevCell(row, col, direction);
          if (prev) {
            newGrid[prev.row][prev.col] = "";
            setUserGrid(newGrid);
            setSelectedCell(prev);
          }
        }
      } else {
        const newGrid = userGrid.map((r) => [...r]);
        newGrid[row][col] = key;
        setUserGrid(newGrid);

        if (checkCompletion(newGrid)) {
          setTimeout(
            () => Alert.alert("🎉 बधाई हो!", "आपने पहेली पूरी कर ली!"),
            100,
          );
        }

        const next = moveToNextCell(row, col, direction);
        if (next) {
          setSelectedCell(next);
        }
      }
    },
    [
      selectedCell,
      userGrid,
      direction,
      moveToNextCell,
      moveToPrevCell,
      checkCompletion,
    ],
  );

  const onCluePress = useCallback((clue: ClueData, dir: Direction) => {
    setSelectedCell({ row: clue.row, col: clue.col });
    setDirection(dir);
  }, []);

  // Layout calculations for iPad
  const gridAreaHeight = screenHeight * 0.55;
  const cellSize = Math.min(
    (gridAreaHeight - 4) / puzzle.size,
    (screenWidth * 0.6) / puzzle.size,
  );

  return (
    <View style={styles.container}>
      {/* Top: Clue Bar */}
      <ClueBar
        clueNumber={activeClue?.number ?? null}
        clueText={activeClue?.clue ?? ""}
        direction={direction}
      />

      {/* Middle: Grid + Clue List */}
      <View style={styles.middleRow}>
        <View style={styles.gridContainer}>
          <CrosswordGrid
            puzzle={puzzle}
            userGrid={userGrid}
            selectedCell={selectedCell}
            direction={direction}
            highlightedCells={highlightedCells}
            cellNumbers={cellNumbers}
            onCellPress={onCellPress}
            cellSize={cellSize}
          />
        </View>
        <View style={styles.clueListContainer}>
          <ClueList
            acrossClues={puzzle.across}
            downClues={puzzle.down}
            activeClueNumber={activeClue?.number ?? null}
            activeDirection={direction}
            onCluePress={onCluePress}
          />
        </View>
      </View>

      {/* Bottom: Keyboard */}
      <View style={styles.keyboardContainer}>
        <Keyboard onKeyPress={onKeyPress} />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#ecf0f1",
    paddingTop: 50,
    paddingHorizontal: 16,
    paddingBottom: 10,
  },
  middleRow: {
    flex: 1,
    flexDirection: "row",
  },
  gridContainer: {
    flex: 3,
    justifyContent: "center",
    alignItems: "center",
  },
  clueListContainer: {
    flex: 2,
    borderLeftWidth: 1,
    borderLeftColor: "#bdc3c7",
    marginLeft: 10,
  },
  keyboardContainer: {
    paddingTop: 8,
  },
});

export default CrosswordScreen;
