import React from "react";
import { View, Text, StyleSheet } from "react-native";

interface ClueBarProps {
  clueNumber: number | null;
  clueText: string;
  direction: "across" | "down";
}

const ClueBar: React.FC<ClueBarProps> = ({
  clueNumber,
  clueText,
  direction,
}) => {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>
        {clueNumber
          ? `${clueNumber} ${direction === "across" ? "→" : "↓"}`
          : ""}
      </Text>
      <Text style={styles.clueText} numberOfLines={2}>
        {clueText || "किसी सेल पर टैप करें"}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#2c3e50",
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 8,
    marginBottom: 12,
  },
  label: {
    color: "#f39c12",
    fontSize: 18,
    fontWeight: "bold",
    marginRight: 12,
    minWidth: 50,
  },
  clueText: {
    color: "#ffffff",
    fontSize: 20,
    flex: 1,
  },
});

export default ClueBar;
