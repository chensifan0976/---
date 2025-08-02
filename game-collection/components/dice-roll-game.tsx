"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export default function DiceRollGame() {
  const [diceValue, setDiceValue] = useState<number | null>(null)
  const [score, setScore] = useState(0)
  const [message, setMessage] = useState("点击掷骰子开始游戏！")

  const rollDice = () => {
    const roll = Math.floor(Math.random() * 6) + 1 // Generate a number between 1 and 6
    setDiceValue(roll)
    setScore(score + roll)
    setMessage(`你掷出了 ${roll} 点！`)
  }

  const resetGame = () => {
    setDiceValue(null)
    setScore(0)
    setMessage("点击掷骰子开始游戏！")
  }

  return (
    <Card className="w-full max-w-md mx-auto">
      <CardHeader>
        <CardTitle className="text-center">掷骰子游戏</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col items-center gap-6">
        <p className="text-lg text-center">{message}</p>
        <div className="text-8xl font-bold text-purple-600">{diceValue !== null ? diceValue : "🎲"}</div>
        <p className="text-3xl font-semibold">总分: {score}</p>
        <Button onClick={rollDice} className="w-full max-w-xs py-3 text-lg">
          掷骰子
        </Button>
        <Button onClick={resetGame} variant="outline" className="w-full max-w-xs bg-transparent">
          重置游戏
        </Button>
      </CardContent>
    </Card>
  )
}
