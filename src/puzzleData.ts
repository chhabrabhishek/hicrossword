import { PuzzleData } from "./types";

const examplePuzzle: PuzzleData = {
  size: 10,
  grid: [
    ["K", "U", "T", "T", "A", "", "S", "U", "R", "Y"],
    ["H", "", "", "", "N", "", "U", "", "O", ""],
    ["I", "", "B", "H", "A", "R", "A", "T", "", ""],
    ["L", "", "H", "", "R", "", "R", "", "T", ""],
    ["A", "N", "A", "R", "", "", "Y", "", "I", ""],
    ["D", "", "K", "", "P", "A", "A", "N", "", ""],
    ["I", "", "S", "", "A", "", "", "", "N", ""],
    ["", "", "H", "A", "N", "S", "", "", "A", ""],
    ["G", "A", "A", "Y", "", "", "D", "H", "A", "N"],
    ["", "", "K", "", "", "", "", "", "L", ""],
  ],
  across: [
    {
      number: 1,
      row: 0,
      col: 0,
      answer: "KUTTA",
      clue: "पालतू जानवर जो भौंकता है",
    },
    {
      number: 5,
      row: 0,
      col: 6,
      answer: "SURY",
      clue: "हमारे सौरमंडल का तारा (अधूरा)",
    },
    { number: 7, row: 2, col: 2, answer: "BHARAT", clue: "हमारे देश का नाम" },
    { number: 9, row: 4, col: 0, answer: "ANAR", clue: "लाल दानों वाला फल" },
    {
      number: 11,
      row: 5,
      col: 4,
      answer: "PAAN",
      clue: "बनारस का मशहूर पत्ता",
    },
    {
      number: 12,
      row: 7,
      col: 2,
      answer: "HANS",
      clue: "सफ़ेद पक्षी जो तालाब में तैरता है",
    },
    {
      number: 13,
      row: 8,
      col: 0,
      answer: "GAAY",
      clue: "दूध देने वाला पालतू जानवर",
    },
    { number: 14, row: 8, col: 6, answer: "DHAN", clue: "धन-दौलत, पैसा" },
  ],
  down: [
    {
      number: 1,
      row: 0,
      col: 0,
      answer: "KHILADI",
      clue: "खेल खेलने वाला व्यक्ति",
    },
    {
      number: 2,
      row: 0,
      col: 4,
      answer: "ANARPAAN",
      clue: "अनार और पान (मिलाकर)",
    },
    {
      number: 3,
      row: 0,
      col: 6,
      answer: "SURYA",
      clue: "हमारे सौरमंडल का तारा",
    },
    {
      number: 4,
      row: 2,
      col: 2,
      answer: "BHAKSHAK",
      clue: "खाने वाला, भक्षण करने वाला",
    },
    {
      number: 6,
      row: 0,
      col: 8,
      answer: "ROTINAAL",
      clue: "रोटी और नाल (मिलाकर)",
    },
    { number: 8, row: 8, col: 0, answer: "GA", clue: "संगीत का एक सुर" },
    { number: 10, row: 8, col: 8, answer: "AL", clue: "अल (उपसर्ग)" },
  ],
};

export default examplePuzzle;
