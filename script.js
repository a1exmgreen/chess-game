const board = document.getElementById("board");

const files = ["A", "B", "C", "D", "E", "F", "G", "H"];

let selectedPiece = null;

let currentPlayer = "white";

const chessBoard = [
    ["♜", "♞", "♝", "♛", "♚", "♝", "♞", "♜"],
    ["♟", "♟", "♟", "♟", "♟", "♟", "♟", "♟"],
    ["", "", "", "", "", "", "", ""],
    ["", "", "", "", "", "", "", ""],
    ["", "", "", "", "", "", "", ""],
    ["", "", "", "", "", "", "", ""],
    ["♙", "♙", "♙", "♙", "♙", "♙", "♙", "♙"],
    ["♖", "♘", "♗", "♕", "♔", "♗", "♘", "♖"]
];

function isWhitePiece(piece) {
    return piece !== "" && "♔♕♖♗♘♙".includes(piece);
}

function isBlackPiece(piece) {
    return piece !== "" && "♚♛♜♝♞♟".includes(piece);
}

function pieceBelongsToCurrentPlayer(piece) {
    
    if (currentPlayer === "white") {
        return isWhitePiece(piece);
    }

    return isBlackPiece(piece);
}

// Pawn validation
function isValidPawnMove(
    fromRow,
    fromCol,
    toRow,
    toCol,
    piece
) {

    // White pawn
    if (piece === "♙") {

        // Move 1 square foward
        if (
            fromCol === toCol &&
            toRow === fromRow - 1 &&
            chessBoard[toRow][toCol] === ""
        ) {
            return true;
        }

        // Move 2 squares from starting position
        if (
            fromRow === 6 &&
            fromCol === toCol &&
            toRow === 4 &&
            chessBoard[5][toCol] === "" &&
            chessBoard[4][toCol] === ""
        ) {
            return true;
        }

        // Capture diagonally
        if (
            Math.abs(toCol - fromCol) === 1 &&
            toRow === fromRow - 1 &&
            isBlackPiece(chessBoard[toRow][toCol])
        ) {
            return true;
        }
    }

    // Black Pawn
    if (piece === "♟") {

        // Move 1 square forward
        if (
            fromCol === toCol &&
            toRow === fromRow + 1 &&
            chessBoard[toRow][toCol] === ""
        ) {
            return true;
        }

        // Move 2 squares from starting position
        if (
            fromRow === 1 &&
            fromCol === toCol &&
            toRow === 3 &&
            chessBoard[2][toCol] === "" &&
            chessBoard[3][toCol] === ""
        ) {
            return true;
        }

        // Capture diagonally
        if (
            Math.abs(toCol - fromCol) === 1 &&
            toRow === fromRow + 1 &&
            isWhitePiece(chessBoard[toRow][toCol])
        ) {
            return true;
        }
    }

    return false;
}

// Knight Validation
function isValidKnightMove (
    fromRow,
    fromCol,
    toRow,
    toCol
) {
    const rowDiffernce = Math.abs(toRow - fromRow);
    const colDifference = Math.abs(toCol - fromCol);

    return (
        (rowDiffernce === 2 && colDifference === 1) ||
        (rowDifference === 1 && colDifference === 2)
    );
}

drawBoard();

function drawBoard() {
    
    board.innerHTML ="";
    
    for (let row = 0; row < 8; row++) {

        for (let col = 0; col < 8; col++) {

            const square = document.createElement("div");

            square.classList.add("square");

            if ((row + col) % 2 === 0) {
                square.classList.add("light");
            } else {
                square.classList.add("dark");
            }

            const coordinate = files[col] + (8 - row);

            square.dataset.coordinate = coordinate;

            square.textContent = chessBoard[row][col];

            if (isWhitePiece(chessBoard[row][col])) {
                square.classList.add("white-piece");
            }

            if(isBlackPiece(chessBoard[row][col])) {
                square.classList.add("black-piece");
            }

            square.setAttribute("data-row", row);
            square.setAttribute("data-col", col);

            square.addEventListener("click", () => {

                console.log("Clicked:", row, col);
                
                const piece = chessBoard[row][col];

                // Select a piece
                if (
                    !selectedPiece &&
                    piece !== "" &&
                    pieceBelongsToCurrentPlayer(piece)
                ) {
                    
                    selectedPiece = {
                        row: row,
                        col: col
                    };

                    square.classList.add("selected");

                    document.getElementById("selected-coordinate").textContent = `Selected: ${coordinate}`;

                    return;
                }

                // Move selected piece
                if (selectedPiece) {

                    if (
                        selectedPiece.row === row &&
                        selectedPiece.col === col
                    ) {
                        
                        selectedPiece = null;

                        drawBoard();

                        document.getElementById("selected-coordinate").textContent = "Selected: None";

                        return;
                    }

                    const fromRow = selectedPiece.row;
                    const fromCol = selectedPiece.col;

                    const movingPiece = chessBoard[fromRow][fromCol];
                    const targetPiece = chessBoard[row][col];

                    if (

                        (isWhitePiece(movingPiece) && isWhitePiece(targetPiece)) ||
                        (isBlackPiece(movingPiece) && isBlackPiece(targetPiece))

                    ) {

                        selectedPiece = {
                            
                            row: row, 
                            col: col
                        };

                        drawBoard();
                        
                        document.getElementById("selected-coordinate").textContent = `Selected: ${coordinate}`;

                        return;
                    }
                    
                    if (
                        movingPiece === "♙" ||
                        movingPiece === "♟"
                    ) {

                        if (!isValidPawnMove(
                            fromRow,
                            fromCol,
                            row,
                            col,
                            movingPiece
                        )) {

                            alert("Invalid pawn move");

                            selectedPiece = null;

                            drawBoard();
                            
                            document.getElementById("selected-coordinate").textContent = "Selected: None";

                            return;
                        }
                    }

                    if (
                        movingPiece === "♘" ||
                        movingPiece === "♞"
                    ) {
                        if (!isValidKnightMove(
                            fromRow,
                            fromCol,
                            row,
                            col
                        )) {

                            alert("Invalid knight move");

                            selectedPiece = null;

                            drawBoard();

                            document.getElementById("selected-coordinate").textContent = "Selected: None";

                            return;
                        }
                    }

                    chessBoard[row][col] = movingPiece;
                    chessBoard[fromRow][fromCol] = "";

                    currentPlayer =
                        currentPlayer === "white"
                        ? "black"
                        : "white";

                    selectedPiece = null;

                    drawBoard();

                    document.getElementById("turn-indicator").textContent = `Turn: ${currentPlayer.charAt(0).toUpperCase() + currentPlayer.slice(1)}`;

                    document.getElementById("selected-coordinate").textContent = "Selected: None";
                }
            });

            board.appendChild(square);
        }
    }
}