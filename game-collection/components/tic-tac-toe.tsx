"use client"

import { useState } from "react"

// Helper function to determine the winner
function calculateWinner(squares: (string | null)[]) {
  const lines = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
  ]
  for (let i = 0; i < lines.length; i++) {
    const [a, b, c] = lines[i]
    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
      return squares[a]
    }
  }
  return null
}

interface SquareProps {
  value: string | null
  onSquareClick: () => void
}

function Square({ value, onSquareClick }: SquareProps) {
  return (
    <button
      className="w-16 h-16 text-3xl font-bold border border-gray-400 flex items-center justify-center bg-white hover:bg-gray-100 transition-colors duration-200"
      onClick={onSquareClick}
    >
      {value}
    </button>
  )
}

interface BoardProps {
  xIsNext: boolean
  squares: (string | null)[]
  onPlay: (nextSquares: (string | null)[]) => void
}

function Board({ xIsNext, squares, onPlay }: BoardProps) {
  function handleClick(i: number) {
    if (calculateWinner(squares) || squares[i]) {
      return
    }
    const nextSquares = squares.slice()
    if (xIsNext) {
      nextSquares[i] = "X"
    } else {
      nextSquares[i] = "O"
    }
    onPlay(nextSquares)
  }

  const winner = calculateWinner(squares)
  let status
  if (winner) {
    status = "赢家: " + winner
  } else {
    status = "下一位玩家: " + (xIsNext ? "X" : "O")
  }

  const renderSquare = (i: number) => <Square value={squares[i]} onSquareClick={() => handleClick(i)} />

  return (
    <div className="p-4 bg-gray-50 rounded-lg shadow-md">
      <div className="mb-4 text-xl font-semibold text-center">{status}</div>
      <div className="grid grid-cols-3 gap-1">
        {renderSquare(0)}
        {renderSquare(1)}
        {renderSquare(2)}
        {renderSquare(3)}
        {renderSquare(4)}
        {renderSquare(5)}
        {renderSquare(6)}
        {renderSquare(7)}
        {renderSquare(8)}
      </div>
    </div>
  )
}

export default function TicTacToeGame() {
  const [history, setHistory] = useState<Array<(string | null)[]>>([Array(9).fill(null)])
  const [currentMove, setCurrentMove] = useState(0)
  const xIsNext = currentMove % 2 === 0
  const currentSquares = history[currentMove]

  function handlePlay(nextSquares: (string | null)[]) {
    const nextHistory = [...history.slice(0, currentMove + 1), nextSquares]
    setHistory(nextHistory)
    setCurrentMove(nextHistory.length - 1)
  }

  function jumpTo(nextMove: number) {
    setCurrentMove(nextMove)
  }

  const moves = history.map((squares, move) => {
    let description
    if (move > 0) {
      description = "回到第 " + move + " 步"
    } else {
      description = "回到游戏开始"
    }
    return (
      <li key={move} className="mb-1">
        <button
          onClick={() => jumpTo(move)}
          className="px-3 py-1 rounded-md bg-blue-500 text-white hover:bg-blue-600 transition-colors duration-200 text-sm"
        >
          {description}
        </button>
      </li>
    )
  })

  return (
    <div className="flex flex-col md:flex-row gap-8 p-6 bg-gray-100 rounded-lg shadow-lg max-w-4xl mx-auto">
      <div className="game-board">
        <Board xIsNext={xIsNext} squares={currentSquares} onPlay={handlePlay} />
      </div>
      <div className="game-info bg-white p-4 rounded-lg shadow-md flex-1">
        <h2 className="text-xl font-bold mb-4">游戏历史</h2>
        <ol className="list-none p-0">{moves}</ol>
      </div>
    </div>
  )
}
