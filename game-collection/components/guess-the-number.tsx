"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export default function GuessTheNumberGame() {
  const [targetNumber, setTargetNumber] = useState(0)
  const [guess, setGuess] = useState<string>("")
  const [message, setMessage] = useState("请输入你的猜测！")
  const [attempts, setAttempts] = useState(0)
  const [gameOver, setGameOver] = useState(false)

  useEffect(() => {
    resetGame()
  }, [])

  const generateRandomNumber = () => {
    return Math.floor(Math.random() * 100) + 1 // Number between 1 and 100
  }

  const resetGame = () => {
    setTargetNumber(generateRandomNumber())
    setGuess("")
    setMessage("请输入你的猜测！")
    setAttempts(0)
    setGameOver(false)
  }

  const handleGuess = () => {
    const parsedGuess = Number.parseInt(guess)

    if (isNaN(parsedGuess)) {
      setMessage("请输入一个有效的数字！")
      return
    }

    setAttempts(attempts + 1)

    if (parsedGuess === targetNumber) {
      setMessage(`恭喜你！你猜对了！数字是 ${targetNumber}。你用了 ${attempts + 1} 次尝试。`)
      setGameOver(true)
    } else if (parsedGuess < targetNumber) {
      setMessage("太低了！请再试一次。")
    } else {
      setMessage("太高了！请再试一次。")
    }
    setGuess("") // Clear input after guess
  }

  return (
    <Card className="w-full max-w-md mx-auto">
      <CardHeader>
        <CardTitle className="text-center">猜数字游戏</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col items-center gap-4">
        <p className="text-lg text-center">{message}</p>
        {!gameOver ? (
          <>
            <Input
              type="number"
              placeholder="输入你的猜测 (1-100)"
              value={guess}
              onChange={(e) => setGuess(e.target.value)}
              className="w-full max-w-xs text-center"
              onKeyPress={(e) => {
                if (e.key === "Enter") {
                  handleGuess()
                }
              }}
            />
            <Button onClick={handleGuess} className="w-full max-w-xs">
              猜测
            </Button>
          </>
        ) : (
          <Button onClick={resetGame} className="w-full max-w-xs">
            再玩一次
          </Button>
        )}
        <p className="text-sm text-gray-600">尝试次数: {attempts}</p>
      </CardContent>
    </Card>
  )
}
