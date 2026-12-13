from pathlib import Path

readme = """# Tic Tac Toe Game

A browser-based Tic Tac Toe game built using HTML, CSS, and JavaScript. Play against another person or challenge a computer opponent.

## Features

- **Player vs Player:** Two players take turns using X and O.
- **Player vs AI:** Play as X against a computer opponent playing as O.
- **Winner detection:** Checks all rows, columns, and diagonals for a winning combination.
- **Draw detection:** Detects when all nine cells are filled without a winner.
- **Restart:** Clears the board and starts a new round.
- **AI strategy:** The computer checks for a winning move, blocks the player's winning move, prefers the center, then chooses a corner or another available cell.

## Technologies Used

- HTML5
- CSS3
- JavaScript

## Project Files

```text
tic-tac-toe/
├── tic.html
├── toe.js
└── tac.css
```

> **Note:** The HTML file links to `tac.css`. Make sure that stylesheet is in the same folder. The CSS file was not included with the supplied HTML and JavaScript files.

## How to Run

1. Download or clone the project files.
2. Keep `tic.html`, `toe.js`, and `tac.css` in the same folder.
3. Open `tic.html` in a web browser.
4. Choose **Player vs Player** or **Player vs AI**.
5. Click an empty cell to make a move.
6. Select **Restart** to start a new round.

## How to Play

- The first player uses **X**.
- The second player or AI uses **O**.
- Players take turns selecting empty cells.
- Get three matching symbols in a row, column, or diagonal to win.
- If all nine cells are filled and nobody wins, the game ends in a draw.

## Future Improvements

- Add a score board.
- Add difficulty levels for the AI.
- Improve the interface with animations and responsive styling.
- Add sound effects.

## Author

Created as a beginner-friendly web development project using HTML, CSS, and JavaScript.
"""

path = Path("/mnt/data/README.md")
path.write_text(readme, encoding="utf-8")
print(f"Created: {path}")
