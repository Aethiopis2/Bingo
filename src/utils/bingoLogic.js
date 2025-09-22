/**
 * @breif bingo logic 
 * 
 * @Author Rediet Worku
 * @date 21st of Septemeber 2025, Sunday
 */

// generate a 5x5 classic bingo grid
export function generateCard() {
    const card = [];
    const ranges = [
        [1, 15],   // B
        [16, 30],  // I
        [31, 45],  // N
        [46, 60],  // G
        [61, 75],  // O
    ];

    for (let col = 0; col < 5; col++) {
        const nums = new Set();
        while (nums.size < 5) {
        const num = Math.floor(Math.random() * (ranges[col][1] - ranges[col][0] + 1)) + ranges[col][0];
        nums.add(num);
        }
        card.push([...nums]);
    }

    // Convert to row-wise array of objects
    const board = Array.from({ length: 5 }, (_, row) =>
        Array.from({ length: 5 }, (_, col) => ({
        number: card[col][row],
        marked: row === 2 && col === 2, // free space
        }))
    );

    board[2][2] = { number: "FREE", marked: true }; // center free space

    return board;
} // end generateBoard


// checks for a win, row, column wise and diagonally
export function checkBingo(board) {
    // check rows
    for (let row = 0; row < 5; row++) {
        if (board[row].every(cell => cell.marked))
            return true;
    } // end for row

    // check columns
    for (let col = 0; col < 5; col++) {
        if (board.every(row => row[col].marked))
            return true;
    } // end check columns

    // finally diagonals
    if ([0,1,2,3,4].every(i => board[i][i].marked)) return true;
    if ([0,1,2,3,4].every(i => board[i][4 - i].marked)) return true;

    // no go
    return false;
} // end checkBingo