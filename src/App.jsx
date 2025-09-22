import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Confetti from "react-confetti";
import { generateCard, checkBingo } from "./utils/bingoLogic";
import useSound from "use-sound";

export default function App() {
  const [board, setBoard] = useState(generateCard());
  const [calledNumbers, setCalledNumbers] = useState([]);
  const [lastNumber, setLastNumber] = useState(null);
  const [bingo, setBingo] = useState(false);

  // Sounds
  const [playDrumroll] = useSound("/sounds/drumroll.mp3", { volume: 0.7 });
  const [playCall] = useSound("/sounds/call.mp3", { volume: 0.8 });
  const [playWin] = useSound("/sounds/bingo.mp3", { volume: 0.9 });

  const allNumbers = Array.from({ length: 75 }, (_, i) => i + 1);

  const callNumber = () => {
    if (calledNumbers.length >= 75 || bingo) return;
    playDrumroll();

    setTimeout(() => {
      const remaining = allNumbers.filter(n => !calledNumbers.includes(n));
      const number = remaining[Math.floor(Math.random() * remaining.length)];
      setCalledNumbers([...calledNumbers, number]);
      setLastNumber(number);
      playCall();

      // Mark board if number is on the card
      setBoard(prev =>
        prev.map(row =>
          row.map(cell =>
            cell.number === number ? { ...cell, marked: true } : cell
          )
        )
      );
    }, 1000); // suspense delay
  };

  // Check Bingo
  useEffect(() => {
    if (!bingo && checkBingo(board)) {
      setBingo(true);
      playWin();
    }
  }, [board, bingo]);

  const resetGame = () => {
    setBoard(generateCard());
    setCalledNumbers([]);
    setLastNumber(null);
    setBingo(false);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-purple-800 to-pink-600 p-4 relative">
      {bingo && <Confetti className="absolute top-0 left-0 w-full h-full" />}

      <h1 className="text-5xl font-extrabold mb-6 text-yellow-400 drop-shadow-lg">
        🎲 Bingo
      </h1>

      {/* Last Called Number */}
      <AnimatePresence mode="wait">
        {lastNumber && !bingo && (
          <motion.div
            key={lastNumber}
            initial={{ scale: 0, opacity: 0, y: -30 }}
            animate={{ scale: 1.5, opacity: 1, y: 0 }}
            exit={{ scale: 0, opacity: 0, y: 30 }}
            transition={{ type: "spring", stiffness: 200 }}
            className="text-7xl font-bold text-yellow-300 drop-shadow-lg mb-4"
          >
            {lastNumber}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Bingo Card */}
      <div className="grid grid-cols-5 gap-2 mb-6">
        {board.flat().map((cell, i) => (
          <motion.div
            key={i}
            animate={{ scale: cell.marked ? 1.1 : 1 }}
            transition={{ type: "spring", stiffness: 200 }}
            className={`w-16 h-16 flex items-center justify-center border-2 rounded-lg font-bold text-xl shadow-md ${
              cell.marked
                ? "bg-green-500 text-white"
                : "bg-white text-gray-800 hover:bg-yellow-200"
            }`}
          >
            {cell.number}
          </motion.div>
        ))}
      </div>

      {/* Call Number / Reset */}
      {!bingo ? (
        <button
          onClick={callNumber}
          className="bg-yellow-400 text-black font-bold py-2 px-6 rounded-xl shadow-lg hover:scale-105 transition-transform"
        >
          Call Number
        </button>
      ) : (
        <button
          onClick={resetGame}
          className="bg-green-500 text-white font-bold py-2 px-6 rounded-xl shadow-lg hover:scale-105 transition-transform"
        >
          🎉 BINGO! Play Again
        </button>
      )}

      {/* Called Numbers */}
      <div className="mt-6 max-w-md text-center">
        <h2 className="text-2xl font-semibold mb-2 text-white">Called Numbers</h2>
        <div className="flex flex-wrap gap-1 justify-center">
          {calledNumbers.map((num, idx) => (
            <motion.span
              key={idx}
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="bg-white border rounded-md px-2 py-1 text-sm shadow"
            >
              {num}
            </motion.span>
          ))}
        </div>
      </div>
    </div>
  );
}