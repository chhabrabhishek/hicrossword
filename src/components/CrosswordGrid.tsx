import React from "react";
import { View, StyleSheet } from "react-native";
import Cell from "./Cell";
import { CellPosition, Direction, PuzzleData } from "../types";

interface CrosswordGridProps {
  puzzle: PuzzleData;
  userGrid: string[][];
  selectedCell: CellPosition | null;
  direction: Direction;
  highlightedCells: CellPosition[];
  cellNumbers: (number | null)[][];
  onCellPress: (row: number, col: number) => void;
  cellSize: number;
}

const CrosswordGrid: React.FC<CrosswordGridProps> = ({
  puzzle,
  userGrid,
  selectedCell,
  highlightedCells,
  cellNumbers,
  onCellPress,
  cellSize,
}) => {
  const isHighlighted = (row: number, col: number): boolean => {
    return highlightedCells.some((c) => c.row === row && c.col === col);
  };

  const isSelected = (row: number, col: number): boolean => {
    return selectedCell?.row === row && selectedCell?.col === col;
  };

  return (
    <View style={styles.grid}>
      {puzzle.grid.map((rowData, rowIdx) => (
        <View key={rowIdx} style={styles.row}>
          {rowData.map((cell, colIdx) => (
            <Cell
              key={`${rowIdx}-${colIdx}`}
              letter={cell}
              userLetter={userGrid[rowIdx][colIdx]}
              isBlack={cell === ""}
              isSelected={isSelected(rowIdx, colIdx)}
              isHighlighted={isHighlighted(rowIdx, colIdx)}
              cellNumber={cellNumbers[rowIdx][colIdx]}
              onPress={() => onCellPress(rowIdx, colIdx)}
              size={cellSize}
            />
          ))}
        </View>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  grid: {
    alignSelf: "center",
    borderWidth: 2,
    borderColor: "#1a1a2e",
  },
  row: {
    flexDirection: "row",
  },
});

export default CrosswordGrid;
