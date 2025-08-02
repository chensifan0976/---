"use client"

import { useState, useEffect, useRef, useCallback } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { cn } from "@/lib/utils"
import VirtualGamepad from "./virtual-gamepad" // 导入虚拟手柄组件

// 游戏配置
const BOARD_SIZE = 20 // 棋盘大小 (20x20)
const CELL_SIZE = 20 // 每个单元格的像素大小
const INITIAL_SNAKE = [{ x: 10, y: 10 }] // 初始蛇头位置
const INITIAL_FOOD = { x: 5, y: 5 } // 初始食物位置
const GAME_SPEED = 150 // 游戏速度（毫秒，越小越快）

// 方向
const DIRECTIONS = {
  UP: { x: 0, y: -1 },
  DOWN: { x: 0, y: 1 },
  LEFT: { x: -1, y: 0 },
  RIGHT: { x: 1, y: 0 },
}

export default function SnakeGame() {
  const [snake, setSnake] = useState(INITIAL_SNAKE)
  const [food, setFood] = useState(INITIAL_FOOD)
  const [direction, setDirection] = useState(DIRECTIONS.RIGHT)
  const [score, setScore] = useState(0)
  const [gameOver, setGameOver] = useState(false)
  const [gameStarted, setGameStarted] = useState(false)
  const gameLoopRef = useRef<NodeJS.Timeout | null>(null)
  const lastDirectionRef = useRef(DIRECTIONS.RIGHT) // 用于防止立即反向

  // 生成新的食物位置
  const generateFood = useCallback(() => {
    let newFood
    do {
      newFood = {
        x: Math.floor(Math.random() * BOARD_SIZE),
        y: Math.floor(Math.random() * BOARD_SIZE),
      }
    } while (snake.some((segment) => segment.x === newFood.x && segment.y === newFood.y)) // 确保食物不在蛇身上
    setFood(newFood)
  }, [snake])

  // 游戏初始化
  const initializeGame = useCallback(() => {
    setSnake(INITIAL_SNAKE)
    setDirection(DIRECTIONS.RIGHT)
    lastDirectionRef.current = DIRECTIONS.RIGHT
    setScore(0)
    setGameOver(false)
    setGameStarted(true)
    generateFood() // 确保食物在蛇初始化后生成
  }, [generateFood])

  // 游戏逻辑：移动蛇，检查碰撞，吃食物
  const moveSnake = useCallback(() => {
    if (gameOver || !gameStarted) return

    setSnake((prevSnake) => {
      const newSnake = [...prevSnake]
      const head = { ...newSnake[0] } // 复制当前蛇头

      // 根据方向移动蛇头
      head.x += direction.x
      head.y += direction.y

      // 检查碰撞：墙壁或自身
      if (
        head.x < 0 ||
        head.x >= BOARD_SIZE ||
        head.y < 0 ||
        head.y >= BOARD_SIZE ||
        newSnake.some((segment) => segment.x === head.x && segment.y === head.y)
      ) {
        setGameOver(true)
        setGameStarted(false) // 游戏结束时停止游戏
        if (gameLoopRef.current) clearInterval(gameLoopRef.current)
        return prevSnake // 游戏结束，不更新蛇的位置
      }

      newSnake.unshift(head) // 将新蛇头添加到数组开头

      // 检查是否吃到食物
      if (head.x === food.x && head.y === food.y) {
        setScore((prevScore) => prevScore + 1)
        generateFood() // 生成新食物
      } else {
        newSnake.pop() // 没吃到食物，移除蛇尾
      }

      return newSnake
    })
  }, [direction, food, gameOver, gameStarted, generateFood])

  // 处理方向改变（键盘或虚拟手柄）
  const handleDirectionChange = useCallback(
    (newDir: { x: number; y: number }) => {
      if (!gameStarted || gameOver) return

      // 防止立即反向
      if (
        (newDir === DIRECTIONS.UP && lastDirectionRef.current === DIRECTIONS.DOWN) ||
        (newDir === DIRECTIONS.DOWN && lastDirectionRef.current === DIRECTIONS.UP) ||
        (newDir === DIRECTIONS.LEFT && lastDirectionRef.current === DIRECTIONS.RIGHT) ||
        (newDir === DIRECTIONS.RIGHT && lastDirectionRef.current === DIRECTIONS.LEFT)
      ) {
        return
      }
      setDirection(newDir)
    },
    [gameStarted, gameOver],
  )

  // 键盘事件监听
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.key) {
        case "ArrowUp":
          handleDirectionChange(DIRECTIONS.UP)
          break
        case "ArrowDown":
          handleDirectionChange(DIRECTIONS.DOWN)
          break
        case "ArrowLeft":
          handleDirectionChange(DIRECTIONS.LEFT)
          break
        case "ArrowRight":
          handleDirectionChange(DIRECTIONS.RIGHT)
          break
      }
    }

    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [handleDirectionChange])

  // 更新 lastDirectionRef
  useEffect(() => {
    lastDirectionRef.current = direction
  }, [direction])

  // 游戏主循环
  useEffect(() => {
    if (gameStarted && !gameOver) {
      gameLoopRef.current = setInterval(moveSnake, GAME_SPEED)
    } else if (gameLoopRef.current) {
      clearInterval(gameLoopRef.current)
    }
    return () => {
      if (gameLoopRef.current) clearInterval(gameLoopRef.current)
    }
  }, [gameStarted, gameOver, moveSnake])

  const handleStartGame = () => {
    initializeGame()
  }

  const handleResetGame = () => {
    if (gameLoopRef.current) clearInterval(gameLoopRef.current)
    setGameStarted(false)
    setGameOver(false)
    setSnake(INITIAL_SNAKE)
    setFood(INITIAL_FOOD)
    setDirection(DIRECTIONS.RIGHT)
    lastDirectionRef.current = DIRECTIONS.RIGHT
    setScore(0)
  }

  return (
    <Card className="w-full max-w-xl mx-auto">
      <CardHeader>
        <CardTitle className="text-center">贪吃蛇</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col items-center gap-6">
        <div className="flex justify-between w-full text-xl font-semibold">
          <span>分数: {score}</span>
          {gameOver && <span className="text-red-600">游戏结束！</span>}
        </div>

        <div
          className="relative border-2 border-gray-400 bg-gray-100"
          style={{ width: BOARD_SIZE * CELL_SIZE, height: BOARD_SIZE * CELL_SIZE }}
        >
          {/* 渲染蛇 */}
          {snake.map((segment, index) => (
            <div
              key={index}
              className={cn(
                "absolute rounded-sm",
                index === 0 ? "bg-green-600" : "bg-green-500", // 蛇头和蛇身
              )}
              style={{
                left: segment.x * CELL_SIZE,
                top: segment.y * CELL_SIZE,
                width: CELL_SIZE,
                height: CELL_SIZE,
              }}
            />
          ))}
          {/* 渲染食物 */}
          <div
            className="absolute bg-red-500 rounded-full"
            style={{
              left: food.x * CELL_SIZE,
              top: food.y * CELL_SIZE,
              width: CELL_SIZE,
              height: CELL_SIZE,
            }}
          />

          {!gameStarted && !gameOver && (
            <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-50">
              <Button onClick={handleStartGame} className="text-lg px-8 py-4">
                开始游戏
              </Button>
            </div>
          )}
          {gameOver && (
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-black bg-opacity-70 text-white text-2xl font-bold">
              <p>游戏结束！</p>
              <p>你的分数: {score}</p>
              <Button onClick={handleStartGame} className="mt-4">
                再玩一次
              </Button>
            </div>
          )}
        </div>

        {gameStarted && !gameOver && (
          <Button onClick={handleResetGame} variant="outline" className="w-full max-w-xs bg-transparent">
            重新开始
          </Button>
        )}

        {/* 虚拟手柄 */}
        <VirtualGamepad onDirectionChange={handleDirectionChange} disabled={!gameStarted || gameOver} />
      </CardContent>
    </Card>
  )
}
