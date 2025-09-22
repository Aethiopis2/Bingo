/**
 * @breif bingo logic 
 * 
 * @Author Rediet Worku
 * @date 21st of Septemeber 2025, Sunday
 */

// generate a 5x5 classic bingo grid
export function generateBoard() {
    const board = [];
    const usedNumbers = new Set();

    for (let row = 0; row < 5; row++) {
        const current_row = [];
        
        for (let col = 0; col < 5; col++) {
            if (row === 2 && col === 2) {
                current_row.push({number: "FREE", marked: true});
            } // end if
            else {
                let num;
                do {
                    num = Math.floor(Math.random() * 75) + 1;
                } while (usedNumbers.has(num));

                usedNumbers.add(num);
                current_row.push({number: num, marked: false});
            } // end else
        } // end nested for col

        board.push(current_row);
    } // end for row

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