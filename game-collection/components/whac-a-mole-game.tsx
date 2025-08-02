"use client"

import { useState, useEffect, useRef, useCallback } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { cn } from "@/lib/utils"

const GAME_DURATION = 30 // 游戏时长，单位秒
const NUM_MOLES = 9 // 地鼠洞的数量
const MOLE_APPEAR_INTERVAL = 800 // 地鼠出现/消失的间隔（毫秒）

export default function WhacAMoleGame() {
  const [score, setScore] = useState(0)
  const [timeLeft, setTimeLeft] = useState(GAME_DURATION)
  const [gameActive, setGameActive] = useState(false)
  const [activeMole, setActiveMole] = useState<number | null>(null) // 当前显示的地鼠索引
  const timerRef = useRef<NodeJS.Timeout | null>(null)
  const moleTimerRef = useRef<NodeJS.Timeout | null>(null)

  const startGame = useCallback(() => {
    setScore(0)
    setTimeLeft(GAME_DURATION)
    setGameActive(true)
    setActiveMole(null)
    setMessage("点击地鼠得分！")

    // 启动游戏计时器
    timerRef.current = setInterval(() => {
      setTimeLeft((prevTime) => {
        if (prevTime <= 1) {
          // 游戏结束
          setGameActive(false)
          if (timerRef.current) clearInterval(timerRef.current)
          if (moleTimerRef.current) clearInterval(moleTimerRef.current)
          setActiveMole(null)
          setMessage(`游戏结束！你的最终分数是 ${score}！`)
          return 0
        }
        return prevTime - 1
      })
    }, 1000)

    // 启动地鼠出现/消失计时器
    moleTimerRef.current = setInterval(() => {
      const randomMole = Math.floor(Math.random() * NUM_MOLES)
      setActiveMole(randomMole)
      // 让地鼠显示一段时间后消失
      setTimeout(() => {
        setActiveMole(null)
      }, MOLE_APPEAR_INTERVAL - 200) // 稍微短一点，确保地鼠不会一直显示
    }, MOLE_APPEAR_INTERVAL)
  }, [score]) // score 依赖是为了在游戏结束消息中显示正确分数

  const stopGame = useCallback(() => {
    setGameActive(false)
    if (timerRef.current) clearInterval(timerRef.current)
    if (moleTimerRef.current) clearInterval(moleTimerRef.current)
    setActiveMole(null)
  }, [])

  useEffect(() => {
    // 清理计时器
    return () => {
      if (timerRef.current) clearInterval(timerRef.current)
      if (moleTimerRef.current) clearInterval(moleTimerRef.current)
    }
  }, [])

  const handleMoleClick = (index: number) => {
    if (gameActive && activeMole === index) {
      setScore((prevScore) => prevScore + 1)
      setActiveMole(null) // 点击后立即隐藏地鼠
    }
  }

  const resetGame = () => {
    stopGame()
    setScore(0)
    setTimeLeft(GAME_DURATION)
    setMessage("点击开始游戏！")
  }

  const [message, setMessage] = useState("点击开始游戏！")

  return (
    <Card className="w-full max-w-lg mx-auto">
      <CardHeader>
        <CardTitle className="text-center">打地鼠</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col items-center gap-6">
        <p className="text-lg text-center">{message}</p>

        <div className="flex justify-between w-full text-xl font-semibold">
          <span>分数: {score}</span>
          <span>时间: {timeLeft} 秒</span>
        </div>
        <Progress value={(timeLeft / GAME_DURATION) * 100} className="w-full" />

        {!gameActive && timeLeft === GAME_DURATION ? (
          <Button onClick={startGame} className="w-full max-w-xs py-3 text-lg">
            开始游戏
          </Button>
        ) : (
          <div className="grid grid-cols-3 gap-4 w-full p-4 bg-gray-100 rounded-lg">
            {Array.from({ length: NUM_MOLES }).map((_, index) => (
              <button
                key={index}
                className={cn(
                  "w-24 h-24 rounded-full flex items-center justify-center text-5xl transition-all duration-200",
                  "bg-gray-300 border-4 border-gray-400",
                  gameActive && activeMole === index
                    ? "bg-green-400 scale-105 shadow-lg cursor-pointer"
                    : "bg-gray-300 cursor-default",
                )}
                onClick={() => handleMoleClick(index)}
                disabled={!gameActive || activeMole !== index}
              >
                {gameActive && activeMole === index ? "🐭" : ""}
              </button>
            ))}
          </div>
        )}

        {(!gameActive && timeLeft === 0) || (!gameActive && timeLeft === GAME_DURATION && score > 0) ? (
          <Button onClick={resetGame} variant="outline" className="w-full max-w-xs bg-transparent">
            重新开始
          </Button>
        ) : null}
      </CardContent>
    </Card>
  )
}
