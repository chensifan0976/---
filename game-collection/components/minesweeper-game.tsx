"use client"

import type React from "react"

import { useState, useEffect, useCallback } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { cn } from "@/lib/utils"
import { Flag, Bomb } from "lucide-react" // 导入图标

// 游戏配置
const BOARD_ROWS = 10
const BOARD_COLS = 10
const NUM_MINES = 15

// 单元格状态
interface Cell {
  row: number
  col: number
  isMine: boolean
  isRevealed: boolean
  isFlagged: boolean
  minesAround: number // 周围雷的数量
}

// Helper function to create a new board state
const createNewBoard = (): Cell[][] => {
  const newBoard: Cell[][] = Array(BOARD_ROWS)
    .fill(null)
    .map((_, r) =>
      Array(BOARD_COLS)
        .fill(null)
        .map((_, c) => ({
          row: r,
          col: c,
          isMine: false,
          isRevealed: false,
          isFlagged: false,
          minesAround: 0,
        })),
    )

  // 随机放置地雷
  let minesPlaced = 0
  while (minesPlaced < NUM_MINES) {
    const r = Math.floor(Math.random() * BOARD_ROWS)
    const c = Math.floor(Math.random() * BOARD_COLS)
    if (!newBoard[r][c].isMine) {
      newBoard[r][c].isMine = true
      minesPlaced++
    }
  }

  // 计算每个单元格周围的地雷数量
  for (let r = 0; r < BOARD_ROWS; r++) {
    for (let c = 0; c < BOARD_COLS; c++) {
      if (!newBoard[r][c].isMine) {
        let count = 0
        for (let dr = -1; dr <= 1; dr++) {
          for (let dc = -1; dc <= 1; dc++) {
            if (dr === 0 && dc === 0) continue
            const nr = r + dr
            const nc = c + dc
            if (nr >= 0 && nr < BOARD_ROWS && nc >= 0 && nc < BOARD_COLS && newBoard[nr][nc].isMine) {
              count++
            }
          }
        }
        newBoard[r][c].minesAround = count
      }
    }
  }
  return newBoard
}

export default function MinesweeperGame() {
  // Initialize board using a lazy initializer to ensure it's always populated
  const [board, setBoard] = useState<Cell[][]>(createNewBoard)
  const [gameOver, setGameOver] = useState(false)
  const [gameWon, setGameWon] = useState(false)
  const [minesLeft, setMinesLeft] = useState(NUM_MINES)
  const [gameStarted, setGameStarted] = useState(true) // Game starts immediately with the board

  // No need for useEffect to initialize board on mount anymore, as createNewBoard is called directly in useState

  // 递归揭示空白单元格
  const revealCell = useCallback((r: number, c: number, currentBoard: Cell[][]) => {
    if (
      r < 0 ||
      r >= BOARD_ROWS ||
      c < 0 ||
      c >= BOARD_COLS ||
      currentBoard[r][c].isRevealed ||
      currentBoard[r][c].isFlagged
    ) {
      return
    }

    currentBoard[r][c].isRevealed = true

    if (currentBoard[r][c].minesAround === 0 && !currentBoard[r][c].isMine) {
      for (let dr = -1; dr <= 1; dr++) {
        for (let dc = -1; dc <= 1; dc++) {
          if (dr === 0 && dc === 0) continue
          revealCell(r + dr, c + dc, currentBoard)
        }
      }
    }
  }, [])

  // 处理左键点击（揭示单元格）
  const handleCellClick = useCallback(
    (r: number, c: number) => {
      if (gameOver || gameWon || board[r][c].isRevealed || board[r][c].isFlagged) {
        return
      }

      const newBoard = board.map((row) => row.map((cell) => ({ ...cell }))) // 深拷贝

      if (newBoard[r][c].isMine) {
        // 游戏失败
        newBoard[r][c].isRevealed = true // 显示被点击的雷
        setGameOver(true)
        // 揭示所有雷
        for (let row = 0; row < BOARD_ROWS; row++) {
          for (let col = 0; col < BOARD_COLS; col++) {
            if (newBoard[row][col].isMine) {
              newBoard[row][col].isRevealed = true
            }
          }
        }
        setBoard(newBoard) // 更新棋盘以显示所有雷
        return
      }

      revealCell(r, c, newBoard)
      setBoard(newBoard)
    },
    [board, gameOver, gameWon, revealCell],
  )

  // 处理右键点击（标记/取消标记）
  const handleContextMenu = useCallback(
    (e: React.MouseEvent, r: number, c: number) => {
      e.preventDefault() // 阻止默认右键菜单
      if (gameOver || gameWon || board[r][c].isRevealed) {
        return
      }

      const newBoard = board.map((row) => row.map((cell) => ({ ...cell })))
      newBoard[r][c].isFlagged = !newBoard[r][c].isFlagged
      setBoard(newBoard)
      setMinesLeft((prev) => (newBoard[r][c].isFlagged ? prev - 1 : prev + 1))
    },
    [board, gameOver, gameWon],
  )

  // 检查游戏胜利条件
  useEffect(() => {
    if (gameOver || gameWon) return

    let revealedCount = 0
    // let flaggedMines = 0; // Not strictly needed for win condition
    // let totalMines = 0; // Not strictly needed for win condition

    for (let r = 0; r < BOARD_ROWS; r++) {
      for (let c = 0; c < BOARD_COLS; c++) {
        if (board[r][c].isRevealed && !board[r][c].isMine) {
          revealedCount++
        }
        // if (board[r][c].isMine) {
        //   totalMines++;
        //   if (board[r][c].isFlagged) {
        //     flaggedMines++;
        //   }
        // }
      }
    }

    // 胜利条件：所有非雷单元格都被揭示
    if (revealedCount === BOARD_ROWS * BOARD_COLS - NUM_MINES) {
      setGameWon(true)
      setGameOver(true)
    }
  }, [board, gameOver, gameWon])

  const resetGame = useCallback(() => {
    setBoard(createNewBoard())
    setGameOver(false)
    setGameWon(false)
    setMinesLeft(NUM_MINES)
    setGameStarted(true)
  }, [])

  return (
    <Card className="w-full max-w-xl mx-auto">
      <CardHeader>
        <CardTitle className="text-center">扫雷</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col items-center gap-6">
        <div className="flex justify-between w-full text-xl font-semibold px-4">
          <span>剩余雷数: {minesLeft}</span>
          {gameWon && <span className="text-green-600">恭喜你，你赢了！🎉</span>}
          {gameOver && !gameWon && <span className="text-red-600">游戏结束，你输了！💣</span>}
          <Button onClick={resetGame} size="sm">
            {gameOver || !gameStarted ? "再玩一次" : "重新开始"}
          </Button>
        </div>

        <div
          className="grid border-2 border-gray-400 bg-gray-200"
          style={{
            gridTemplateColumns: `repeat(${BOARD_COLS}, 1fr)`,
            gridTemplateRows: `repeat(${BOARD_ROWS}, 1fr)`,
            width: BOARD_COLS * 32, // 每个单元格32px
            height: BOARD_ROWS * 32,
          }}
        >
          {board.map((row, rIdx) =>
            row.map((cell, cIdx) => (
              <button
                key={`${rIdx}-${cIdx}`}
                className={cn(
                  "w-8 h-8 flex items-center justify-center text-lg font-bold border border-gray-300",
                  cell.isRevealed
                    ? cell.isMine
                      ? "bg-red-500" // 踩到雷
                      : cell.minesAround === 0
                        ? "bg-gray-300" // 空白
                        : "bg-gray-300 text-blue-700" // 数字
                    : "bg-gray-400 hover:bg-gray-500", // 未揭示
                  cell.isFlagged && !cell.isRevealed && "bg-yellow-300", // 标记
                  gameOver && cell.isMine && !cell.isRevealed && "bg-red-300", // 游戏结束时显示未标记的雷
                )}
                onClick={() => handleCellClick(rIdx, cIdx)}
                onContextMenu={(e) => handleContextMenu(e, rIdx, cIdx)}
                disabled={gameOver || gameWon}
              >
                {cell.isRevealed ? (
                  cell.isMine ? (
                    <Bomb className="w-5 h-5 text-black" />
                  ) : cell.minesAround > 0 ? (
                    cell.minesAround
                  ) : (
                    ""
                  )
                ) : cell.isFlagged ? (
                  <Flag className="w-4 h-4 text-red-600" />
                ) : (
                  ""
                )}
              </button>
            )),
          )}
        </div>
      </CardContent>
    </Card>
  )
}
