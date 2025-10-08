import React, { useState } from 'react';

interface SquareProps {
  value: string | null;
  onSquareClick: () => void;
}

interface BoardProps {
  xIsNext: boolean;
  squares: Array<string | null>;
  onPlay: (nextSquares: Array<string | null>) => void;
}

interface SquareProps {
  value: string | null;
  onSquareClick: () => void;
  isWinning?: boolean;
}

function Square({ value, onSquareClick, isWinning = false }: SquareProps) {
  const squareClass = `square ${isWinning ? 'winning-tile' : ''}`;
  
  return (
    <button className={squareClass} data-value={value} onClick={onSquareClick}>
      {value}
    </button>
  );
}

function Board({ xIsNext, squares, onPlay }: BoardProps) {
  function handleClick(i: number) {
    if (calculateWinner(squares) || squares[i]) {
      return;
    }
    const nextSquares = squares.slice();
    if (xIsNext) {
      nextSquares[i] = 'X';
    } else {
      nextSquares[i] = 'O';
    }
    onPlay(nextSquares);
  }

  const winnerInfo = calculateWinner(squares);
  const winner = winnerInfo ? winnerInfo.winner : null;
  const winningLine = winnerInfo ? winnerInfo.line : null;
  const isDraw = squares.every(square => square !== null) && !winner;

  const boardClass = winner ? 
    (winner === 'X' ? 'board x-wins' : 'board o-wins') : 
    (isDraw ? 'board no-winner' : 'board');

  let status: string;
  if (winner) {
    status = 'Winner: ' + winner;
  } else if (isDraw) {
    status = 'Game ended in a draw!';
  } else {
    status = 'Next player: ' + (xIsNext ? 'X' : 'O');
  }

  // Get winning tile indices
  const getWinningTiles = () => {
    if (!winningLine) return [];
    const lines = [
      [0, 1, 2], [3, 4, 5], [6, 7, 8], // rows
      [0, 3, 6], [1, 4, 7], [2, 5, 8], // columns
      [0, 4, 8], [2, 4, 6] // diagonals
    ];
    return lines[winningLine];
  };

  const winningTiles = getWinningTiles();

  // Check if a square is a winning tile
  const isWinningTile = (index: number) => {
    return winningTiles.includes(index);
  };

  return (
    <div className="board-container">
      <div className="status">{status}</div>
      <div className={boardClass}>
        <div className="board-row">
          <Square 
            value={squares[0]} 
            onSquareClick={() => handleClick(0)} 
            isWinning={isWinningTile(0)}
          />
          <Square 
            value={squares[1]} 
            onSquareClick={() => handleClick(1)} 
            isWinning={isWinningTile(1)}
          />
          <Square 
            value={squares[2]} 
            onSquareClick={() => handleClick(2)} 
            isWinning={isWinningTile(2)}
          />
        </div>
        <div className="board-row">
          <Square 
            value={squares[3]} 
            onSquareClick={() => handleClick(3)} 
            isWinning={isWinningTile(3)}
          />
          <Square 
            value={squares[4]} 
            onSquareClick={() => handleClick(4)} 
            isWinning={isWinningTile(4)}
          />
          <Square 
            value={squares[5]} 
            onSquareClick={() => handleClick(5)} 
            isWinning={isWinningTile(5)}
          />
        </div>
        <div className="board-row">
          <Square 
            value={squares[6]} 
            onSquareClick={() => handleClick(6)} 
            isWinning={isWinningTile(6)}
          />
          <Square 
            value={squares[7]} 
            onSquareClick={() => handleClick(7)} 
            isWinning={isWinningTile(7)}
          />
          <Square 
            value={squares[8]} 
            onSquareClick={() => handleClick(8)} 
            isWinning={isWinningTile(8)}
          />
        </div>
      </div>
    </div>
  );
}

export default function Game() {
  const [history, setHistory] = useState<Array<Array<string | null>>>([Array(9).fill(null)]);
  const [currentMove, setCurrentMove] = useState<number>(0);
  const xIsNext = currentMove % 2 === 0;
  const currentSquares = history[currentMove];

  function handlePlay(nextSquares: Array<string | null>) {
    const nextHistory = [...history.slice(0, currentMove + 1), nextSquares];
    setHistory(nextHistory);
    setCurrentMove(nextHistory.length - 1);
  }

  function jumpTo(nextMove: number) {
    setCurrentMove(nextMove);
  }

  function resetGame() {
    setHistory([Array(9).fill(null)]);
    setCurrentMove(0);
  }

  const moves = history.map((squares, move) => {
    let description: string;
    if (move > 0) {
      description = 'Go to move #' + move;
    } else {
      description = 'Go to game start';
    }
    return (
      <li key={move}>
        <button onClick={() => jumpTo(move)}>{description}</button>
      </li>
    );
  });

  const winner = calculateWinner(currentSquares);
  const isDraw = currentSquares.every(square => square !== null) && !winner;

  return (
    <div className="game-container">
      <div className="game-header">
        <h1>Tic Tac Toe</h1>
        {(winner || isDraw) && (
          <button className="reset-button" onClick={resetGame}>
            Play Again
          </button>
        )}
      </div>
      <div className="game">
        <div className="game-board">
          <Board xIsNext={xIsNext} squares={currentSquares} onPlay={handlePlay} />
        </div>
        <div className="game-info">
          <h3>Game History</h3>
          <ol>{moves}</ol>
        </div>
      </div>
    </div>
  );
}

function calculateWinner(squares: Array<string | null>): {winner: string, line: number} | null {
  const lines = [
    [0, 1, 2],
    [3, 4, 5], 
    [6, 7, 8], 
    [0, 3, 6], 
    [1, 4, 7], 
    [2, 5, 8], 
    [0, 4, 8], 
    [2, 4, 6], 
  ];
  
  for (let i = 0; i < lines.length; i++) {
    const [a, b, c] = lines[i];
    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
      return { winner: squares[a]!, line: i };
    }
  }
  return null;
}