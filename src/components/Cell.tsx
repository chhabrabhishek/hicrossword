import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";

interface CellProps {
  letter: string;
  userLetter: string;
  isBlack: boolean;
  isSelected: boolean;
  isHighlighted: boolean;
  cellNumber: number | null;
  onPress: () => void;
  size: number;
}

const Cell: React.FC<CellProps> = ({
  letter,
  userLetter,
  isBlack,
  isSelected,
  isHighlighted,
  cellNumber,
  onPress,
  size,
}) => {
  if (isBlack) {
    return (
      <View
        style={[styles.cell, styles.blackCell, { width: size, height: size }]}
      />
    );
  }

  const isCorrect = userLetter !== "" && userLetter === letter;
  const isWrong = userLetter !== "" && userLetter !== letter;

  return (
    <TouchableOpacity
      style={[
        styles.cell,
        { width: size, height: size },
        isSelected && styles.selectedCell,
        isHighlighted && !isSelected && styles.highlightedCell,
      ]}
      onPress={onPress}
      activeOpacity={0.7}
    >
      {cellNumber !== null && (
        <Text style={[styles.cellNumber, { fontSize: size * 0.22 }]}>
          {cellNumber}
        </Text>
      )}
      <Text
        style={[
          styles.letter,
          { fontSize: size * 0.5 },
          isCorrect && styles.correctLetter,
          isWrong && styles.wrongLetter,
        ]}
      >
        {userLetter}
      </Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  cell: {
    borderWidth: 1,
    borderColor: "#333",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#ffffff",
    position: "relative",
  },
  blackCell: {
    backgroundColor: "#1a1a2e",
  },
  selectedCell: {
    backgroundColor: "#f39c12",
  },
  highlightedCell: {
    backgroundColor: "#aed6f1",
  },
  cellNumber: {
    position: "absolute",
    top: 1,
    left: 2,
    fontWeight: "bold",
    color: "#333",
  },
  letter: {
    fontWeight: "bold",
    color: "#1a1a2e",
  },
  correctLetter: {
    color: "#27ae60",
  },
  wrongLetter: {
    color: "#e74c3c",
  },
});

export default Cell;
