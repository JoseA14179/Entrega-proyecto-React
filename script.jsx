import { useState, useEffect } from "react";
import "./style.css";

function createEmptyBoard() {
    return Array.from({ length: 9 }, () => Array(9).fill(0));
}

function loadInitialBoard() {
    const saved = JSON.parse(localStorage.getItem("sudoku_estado"));
    if (Array.isArray(saved) && saved.length === 9) {
        return saved;
    }

    return createEmptyBoard();
}

function isValid(tablero, fila, col, num) {
    for (let i = 0; i < 9; i++) {
        if (tablero[fila][i] === num) return false;
        if (tablero[i][col] === num) return false;

        const filaBox = Math.floor(fila / 3) * 3 + Math.floor(i / 3);
        const colBox = Math.floor(col / 3) * 3 + (i % 3);
        if (tablero[filaBox][colBox] === num) return false;
    }

    return true;
}

function solveSudoku(tablero) {
    for (let fila = 0; fila < 9; fila++) {
        for (let col = 0; col < 9; col++) {
            if (tablero[fila][col] === 0) {
                for (let num = 1; num <= 9; num++) {
                    if (isValid(tablero, fila, col, num)) {
                        tablero[fila][col] = num;

                        if (solveSudoku(tablero)) {
                            return true;
                        }

                        tablero[fila][col] = 0;
                    }
                }

                return false;
            }
        }
    }

    return true;
}

function SudokuBoard() {
    const [board, setBoard] = useState(loadInitialBoard);

    useEffect(() => {
        localStorage.setItem("sudoku_estado", JSON.stringify(board));
    }, [board]);

    function handleCellChange(rowIndex, colIndex, rawValue) {
        const num = rawValue === "" ? 0 : Number(rawValue);
        if (Number.isNaN(num) || num < 0 || num > 9) return;

        setBoard((prev) =>
            prev.map((row, r) => 
                r === rowIndex
                    ? row.map((cell, c) => (c === colIndex ? num : cell))
                    : row
            )
        );
    }

    function handleLoadBoard() {
        setBoard(loadInitialBoard());
    }

    function handleClearBoard() {
        setBoard(createEmptyBoard());
        //localStorage.removeItem("sudoku_estado");
    }

    function handleSolveBoard()  {
        const copy = board.map((row) => [...row]);
        if (solveSudoku(copy)) {
            setBoard(copy);
        } else {
            alert('Este sudoku no tiene solución válida');
        }
    }

    return (
        <div>
            <div id="sudoku-board" className="board">
                {board.map((row, rowIndex) =>
                    row.map((cell, colIndex) => {
                        const classes = [
                            rowIndex > 0 && rowIndex % 3 ===  0 ? "border-top-thick" : "",
                            colIndex > 0 && colIndex % 3 === 0 ? "border-leeft-thick" : "",
                        ]
                            .filter(Boolean)
                            .join(" ");

                        return (
                            <input key={`${rowIndex}-${colIndex}`} type="number"
                            min="1" max="9" className={classes || undefined}
                            value={cell === 0 ? "" : cell}
                            onChange={(e) =>
                                handleCellChange(rowIndex, colIndex, e.target.value)
                            }
                        />
                        );
                    })
                )}
            </div>

            <div className="controls">
                <button id="btn-cargar" onClick={handleLoadBoard}>
                    Cargar
                </button>
                <button id="btn-limpiar" onClick={handleClearBoard}>
                    Limpiar
                </button>
                <button id="btn-resolver" onClick={handleSolveBoard}>
                    Resolver
                </button>
            </div>
        </div>
    );
}

export default SudokuBoard;