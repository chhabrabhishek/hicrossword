import React from "react";
import { StatusBar } from "expo-status-bar";
import CrosswordScreen from "./src/components/CrosswordScreen";

export default function App() {
  return (
    <>
      <StatusBar style="dark" />
      <CrosswordScreen />
    </>
  );
}
