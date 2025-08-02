"use client"

import { useState, useEffect, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress" // 导入进度条组件

const GAME_DURATION = 10 // 游戏时长，单位秒

export default function ClickerGame() {
  const [score, setScore] = useState(0)
  const [timeLeft, setTimeLeft] = useState(GAME_DURATION)
  const [gameActive, setGameActive] = useState(false)
  const timerRef = useRef<NodeJS.Timeout | null>(null)

  useEffect(() => {
    if (gameActive && timeLeft > 0) {
      timerRef.current = setInterval(() => {
        setTimeLeft((prevTime) => prevTime - 1)
      }, 1000)
    } else if (timeLeft === 0) {
      setGameActive(false)
      if (timerRef.current) {
        clearInterval(timerRef.current)
      }
    }

    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current)
      }
    }
  }, [gameActive, timeLeft])

  const startGame = () => {
    setScore(0)
    setTimeLeft(GAME_DURATION)
    setGameActive(true)
  }

  const handleClick = () => {
    if (gameActive) {
      setScore(score + 1)
    }
  }

  const resetGame = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current)
    }
    setScore(0)
    setTimeLeft(GAME_DURATION)
    setGameActive(false)
  }

  return (
    <Card className="w-full max-w-md mx-auto">
      <CardHeader>
        <CardTitle className="text-center">限时点击挑战</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col items-center gap-6">
        <div className="text-center">
          <p className="text-2xl font-semibold mb-2">分数:</p>
          <p className="text-6xl font-bold text-blue-600">{score}</p>
        </div>

        <div className="w-full max-w-xs">
          <p className="text-lg text-center mb-2">剩余时间: {timeLeft} 秒</p>
          <Progress value={(timeLeft / GAME_DURATION) * 100} className="w-full" />
        </div>

        {!gameActive && timeLeft === GAME_DURATION ? (
          <Button onClick={startGame} className="w-full max-w-xs py-3 text-lg">
            开始游戏
          </Button>
        ) : (
          <Button onClick={handleClick} disabled={!gameActive} className="w-full max-w-xs py-3 text-lg">
            {gameActive ? "点击我！" : "时间到！"}
          </Button>
        )}

        {(!gameActive && timeLeft === 0) || (score > 0 && !gameActive && timeLeft === GAME_DURATION) ? (
          <Button onClick={resetGame} variant="outline" className="w-full max-w-xs bg-transparent">
            重新开始
          </Button>
        ) : null}

        {!gameActive && timeLeft === 0 && (
          <p className="text-xl font-bold text-green-700">游戏结束！你的最终分数是 {score}！</p>
        )}
      </CardContent>
    </Card>
  )
}
