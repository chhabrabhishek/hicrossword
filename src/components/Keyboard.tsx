import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";

interface KeyboardProps {
  onKeyPress: (key: string) => void;
}

const ROWS = [
  ["Q", "W", "E", "R", "T", "Y", "U", "I", "O", "P"],
  ["A", "S", "D", "F", "G", "H", "J", "K", "L"],
  ["Z", "X", "C", "V", "B", "N", "M", "⌫"],
];

const Keyboard: React.FC<KeyboardProps> = ({ onKeyPress }) => {
  return (
    <View style={styles.container}>
      {ROWS.map((row, rowIdx) => (
        <View key={rowIdx} style={styles.row}>
          {row.map((key) => {
            const isBackspace = key === "⌫";
            return (
              <TouchableOpacity
                key={key}
                style={[styles.key, isBackspace && styles.backspaceKey]}
                onPress={() => onKeyPress(isBackspace ? "BACKSPACE" : key)}
                activeOpacity={0.6}
              >
                <Text
                  style={[styles.keyText, isBackspace && styles.backspaceText]}
                >
                  {key}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingVertical: 8,
    paddingHorizontal: 4,
    backgroundColor: "#d5d8dc",
    borderRadius: 8,
  },
  row: {
    flexDirection: "row",
    justifyContent: "center",
    marginBottom: 6,
  },
  key: {
    backgroundColor: "#ffffff",
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderRadius: 6,
    marginHorizontal: 3,
    minWidth: 44,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 1,
    elevation: 2,
  },
  backspaceKey: {
    backgroundColor: "#e74c3c",
    minWidth: 70,
  },
  keyText: {
    fontSize: 20,
    fontWeight: "600",
    color: "#1a1a2e",
  },
  backspaceText: {
    color: "#ffffff",
  },
});

export default Keyboard;
