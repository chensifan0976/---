"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

type Choice = "石头" | "剪刀" | "布" | null

const choices: Choice[] = ["石头", "剪刀", "布"]

export default function RockPaperScissorsGame() {
  const [playerChoice, setPlayerChoice] = useState<Choice>(null)
  const [computerChoice, setComputerChoice] = useState<Choice>(null)
  const [result, setResult] = useState<string>("")
  const [playerScore, setPlayerScore] = useState(0)
  const [computerScore, setComputerScore] = useState(0)

  const getComputerChoice = (): Choice => {
    const randomIndex = Math.floor(Math.random() * choices.length)
    return choices[randomIndex]
  }

  const determineWinner = (player: Choice, computer: Choice): string => {
    if (player === computer) {
      return "平局！"
    }
    if (
      (player === "石头" && computer === "剪刀") ||
      (player === "剪刀" && computer === "布") ||
      (player === "布" && computer === "石头")
    ) {
      setPlayerScore(playerScore + 1)
      return "你赢了！"
    } else {
      setComputerScore(computerScore + 1)
      return "电脑赢了！"
    }
  }

  const handlePlay = (choice: Choice) => {
    const compChoice = getComputerChoice()
    setPlayerChoice(choice)
    setComputerChoice(compChoice)
    setResult(determineWinner(choice, compChoice))
  }

  const resetGame = () => {
    setPlayerChoice(null)
    setComputerChoice(null)
    setResult("")
    setPlayerScore(0)
    setComputerScore(0)
  }

  return (
    <Card className="w-full max-w-md mx-auto">
      <CardHeader>
        <CardTitle className="text-center">石头剪刀布</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col items-center gap-6">
        <div className="flex gap-4">
          {choices.map((choice) => (
            <Button key={choice} onClick={() => handlePlay(choice)} className="px-6 py-3 text-lg">
              {choice}
            </Button>
          ))}
        </div>

        {playerChoice && computerChoice && (
          <div className="text-center text-lg">
            <p>
              你选择了: <span className="font-bold text-blue-600">{playerChoice}</span>
            </p>
            <p>
              电脑选择了: <span className="font-bold text-red-600">{computerChoice}</span>
            </p>
            <p className="text-2xl font-bold mt-2">{result}</p>
          </div>
        )}

        <div className="flex justify-around w-full text-xl font-semibold">
          <span>你的分数: {playerScore}</span>
          <span>电脑分数: {computerScore}</span>
        </div>

        <Button onClick={resetGame} variant="outline" className="w-full max-w-xs bg-transparent">
          重新开始
        </Button>
      </CardContent>
    </Card>
  )
}
