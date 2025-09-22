import { useEffect, useState } from 'react'
import { generateBoard, checkBingo } from "./utils/bingoLogic.js"; 
import './index.css'
import Confetti from 'react-confetti';
import { motion, AnimatePresence } from 'framer-motion';

function App() {
  const [board, setBoard] = useState(generateBoard());
  const [calledNumbers, setCalledNumbers] = useState([]);
  const [bingo, setBingo] = useState(false);
  const [lastNumber, setLastNumber] = useState(null);
  const [windowSize, setWindowSize] = useState({width: 0, height: 0});
  const [avilableNumbers, setAvailableNumbers] = useState(
    Array.from({length: 75}, (_, i) => i + 1)
  );


  useEffect(() => {
    function updateWindowSize() {
      setWindowSize({width: window.innerWidth, height: window.innerHeight});
    } // end updateWindowSize

    updateWindowSize();
    window.addEventListener("resize", updateWindowSize);

    return () => window.removeEventListener("resize", updateWindowSize);
  }, []);

  function callNumber() {
    if (avilableNumbers.length == 0 || bingo) return;

    const idx = Math.floor(Math.random() * avilableNumbers.length);
    const number = avilableNumbers[idx];

    setAvailableNumbers(prev => prev.filter((_, i) => i !== idx));
    setCalledNumbers(prev => [...prev, number]);

    // mark board
    setBoard(prevBoard => 
      prevBoard.map(row =>
        row.map(cell => 
          cell.number === number ? {...cell, marked: true} : cell
        )
      )
    );
  } // end callNumber

  // check for win
  useEffect(() => {
    if (!bingo && checkBingo(board)) {
      setBingo(true);
    } // end if
  }, [board, bingo]);

  function resetGame() {
    setBoard(generateBoard);
    setCalledNumbers([]);
    setAvailableNumbers(Array.from({length: 75}, (_, i) => i + 1));
    setBingo(false);
    setLastNumber(null);
  } // end resetGame

  return (
    <div className='min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-pink-100 to-yellow-100 p-6 relative'>
      {bingo && <Confetti width={windowSize.width} height={windowSize.height} />}

      <h1 className="text-5xl font-extrabold mb-6 text-purple-700 drop-shadow-lg">
        Bingo with React
      </h1>

      {/* lastCalledNumber animation */}
      <AnimatePresence>
        {lastNumber && !bingo && (
          <motion.div 
            key={lastNumber}
            initial={{ scale: 0, opacity: 0, y: -30 }}
            animate={{ scale: 1.3, opacity: 1, y: 0 }}
            exit={{ scale: 0, opacity: 0, y: 30 }}
            transition={{ type: "spring", stiffness: 300, damping: 15 }}
            className="text-6xl font-bold text-orange-600 mb-4">
            {lastNumber}
          </motion.div>
        )}
      </AnimatePresence>

      {/* bingo board */}
      <div className="grid grid-cols-5 gap-2 mp-4">
        {board.flat().map((cell, i) => (
          <motion.div
            key={i}
            animate={{ scale: cell.marked ? 1.1 : 1 }}
            transition={{ type: "spring", stiffness: 200 }}
            className={`w-16 h-16 flex items-center justify-center border-2 rounded-2xl text-xl font-bold shadow-md ${
              cell.marked
                ? "bg-green-500 text-white"
                : "bg-white hover:bg-yellow-200"
            }`}
          >
            {cell.number}
          </motion.div>
        ))}
      </div>

      {/* Call Button */}
      {!bingo ? (
        <button
          onClick={callNumber}
          className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-3 px-6 mt-3 rounded-xl shadow-lg text-xl"
        >
          Call Number
        </button>
      ) : (
        <motion.button
          onClick={resetGame}
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 300 }}
          className="bg-purple-600 hover:bg-purple-700 text-white font-bold py-3 px-6 mt-3 rounded-xl shadow-lg text-xl"
        >
          🎉 BINGO! Play Again
        </motion.button>
      )}

      <div className="mt-4">
        <h2 className="text-2xl font-semibold mb-2">Called Numbers</h2>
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
  )
}

export default App
