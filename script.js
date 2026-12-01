const board = document.getElementById("board");

const files = ["A", "B", "C", "D", "E", "F", "G", "H"];

let selectedPiece = null;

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
    return "♔♕♖♗♘♙".includes(piece);
}

function isBlackPiece(piece) {
    return "♚♛♜♝♞♟".includes(piece);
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

            square.setAttribute("data-row", row);
            square.setAttribute("data-col", col);

            square.addEventListener("click", () => {

                console.log("Clicked:", row, col);
                
                const piece = chessBoard[row][col];

                // Select a piece
                if (!selectedPiece && piece !== "") {
                    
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

                    chessBoard[row][col] = movingPiece;
                    chessBoard[fromRow][fromCol] = "";

                    selectedPiece = null;

                    drawBoard();

                    document.getElementById("selected-coordinate").textContent = "Selected: None";
                }
            });

            board.appendChild(square);
        }
    }
}