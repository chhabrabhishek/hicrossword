import React from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
import { ClueData, Direction } from "../types";

interface ClueListProps {
  acrossClues: ClueData[];
  downClues: ClueData[];
  activeClueNumber: number | null;
  activeDirection: Direction;
  onCluePress: (clue: ClueData, direction: Direction) => void;
}

const ClueList: React.FC<ClueListProps> = ({
  acrossClues,
  downClues,
  activeClueNumber,
  activeDirection,
  onCluePress,
}) => {
  const renderClue = (clue: ClueData, direction: Direction) => {
    const isActive =
      clue.number === activeClueNumber && direction === activeDirection;
    return (
      <TouchableOpacity
        key={`${direction}-${clue.number}`}
        style={[styles.clueItem, isActive && styles.activeClue]}
        onPress={() => onCluePress(clue, direction)}
      >
        <Text style={[styles.clueNumber, isActive && styles.activeText]}>
          {clue.number}.
        </Text>
        <Text
          style={[styles.clueText, isActive && styles.activeText]}
          numberOfLines={2}
        >
          {clue.clue}
        </Text>
      </TouchableOpacity>
    );
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={true}>
      <Text style={styles.sectionTitle}>→ Across</Text>
      {acrossClues.map((clue) => renderClue(clue, "across"))}
      <Text style={styles.sectionTitle}>↓ Down</Text>
      {downClues.map((clue) => renderClue(clue, "down"))}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 12,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#2c3e50",
    marginTop: 12,
    marginBottom: 6,
    borderBottomWidth: 1,
    borderBottomColor: "#bdc3c7",
    paddingBottom: 4,
  },
  clueItem: {
    flexDirection: "row",
    paddingVertical: 8,
    paddingHorizontal: 8,
    borderRadius: 6,
    marginBottom: 2,
  },
  activeClue: {
    backgroundColor: "#aed6f1",
  },
  clueNumber: {
    fontSize: 15,
    fontWeight: "bold",
    color: "#2c3e50",
    minWidth: 30,
  },
  clueText: {
    fontSize: 15,
    color: "#2c3e50",
    flex: 1,
  },
  activeText: {
    color: "#1a5276",
    fontWeight: "600",
  },
});

export default ClueList;
