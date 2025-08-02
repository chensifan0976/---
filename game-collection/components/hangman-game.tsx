"use client"

import { useState, useEffect, useCallback } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

const words = [
  "编程",
  "电脑",
  "键盘",
  "鼠标",
  "显示器",
  "算法",
  "数据",
  "网络",
  "服务器",
  "前端",
  "后端",
  "开发",
  "代码",
  "框架",
  "组件",
]
const MAX_INCORRECT_GUESSES = 6 // 允许的最大错误次数

export default function HangmanGame() {
  const [wordToGuess, setWordToGuess] = useState("")
  const [guessedLetters, setGuessedLetters] = useState<string[]>([])
  const [incorrectGuesses, setIncorrectGuesses] = useState(0)
  const [message, setMessage] = useState("")
  const [gameOver, setGameOver] = useState(false)
  const [currentGuess, setCurrentGuess] = useState("")

  const initializeGame = useCallback(() => {
    const randomWord = words[Math.floor(Math.random() * words.length)]
    setWordToGuess(randomWord.toUpperCase()) // 统一转为大写处理
    setGuessedLetters([])
    setIncorrectGuesses(0)
    setMessage("猜一个字母！")
    setGameOver(false)
    setCurrentGuess("")
  }, [])

  useEffect(() => {
    initializeGame()
  }, [initializeGame])

  // 根据已猜字母显示隐藏的单词
  const displayWord = wordToGuess
    .split("")
    .map((letter) => (guessedLetters.includes(letter) ? letter : "_"))
    .join(" ")

  // 检查游戏是否结束（胜利或失败）
  useEffect(() => {
    if (wordToGuess === "") return // 游戏未初始化

    const uniqueLettersInWord = new Set(wordToGuess.split(""))
    const allLettersGuessed = Array.from(uniqueLettersInWord).every((letter) => guessedLetters.includes(letter))

    if (allLettersGuessed) {
      setMessage(`恭喜你！你猜对了！单词是: ${wordToGuess}`)
      setGameOver(true)
    } else if (incorrectGuesses >= MAX_INCORRECT_GUESSES) {
      setMessage(`游戏结束！你输了。单词是: ${wordToGuess}`)
      setGameOver(true)
    }
  }, [guessedLetters, incorrectGuesses, wordToGuess])

  const handleGuess = () => {
    const guess = currentGuess.toUpperCase().trim()
    setCurrentGuess("") // 清空输入框

    if (!guess || guess.length !== 1 || !/^[A-Z\u4E00-\u9FFF]$/.test(guess)) {
      setMessage("请输入一个有效的单个字母或汉字！")
      return
    }

    if (guessedLetters.includes(guess)) {
      setMessage(`你已经猜过 "${guess}" 了，请换一个！`)
      return
    }

    setGuessedLetters((prev) => [...prev, guess])

    if (wordToGuess.includes(guess)) {
      setMessage(`"${guess}" 猜对了！`)
    } else {
      setIncorrectGuesses((prev) => prev + 1)
      setMessage(`"${guess}" 猜错了！`)
    }
  }

  const hangmanParts = [
    "  O  ", // Head
    "  |  ", // Body
    " /|\\ ", // Arms
    " / \\ ", // Legs
  ]

  const renderHangman = () => {
    let drawing = ""
    if (incorrectGuesses >= 1) drawing += hangmanParts[0] + "\n"
    if (incorrectGuesses >= 2) drawing += hangmanParts[1] + "\n"
    if (incorrectGuesses >= 3) drawing += hangmanParts[2] + "\n"
    if (incorrectGuesses >= 4) drawing += hangmanParts[3] + "\n"
    return <pre className="font-mono text-xl text-red-600 bg-gray-100 p-4 rounded-md">{drawing || "（空）"}</pre>
  }

  return (
    <Card className="w-full max-w-md mx-auto">
      <CardHeader>
        <CardTitle className="text-center">猜词游戏 (Hangman)</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col items-center gap-6">
        <div className="text-center">
          <p className="text-2xl font-bold tracking-widest mb-4">{displayWord}</p>
          <p className="text-lg">{message}</p>
        </div>

        <div className="text-center">
          <p className="text-md text-gray-600">已猜字母: {guessedLetters.join(", ")}</p>
          <p className="text-md text-gray-600">
            错误次数: {incorrectGuesses} / {MAX_INCORRECT_GUESSES}
          </p>
        </div>

        {renderHangman()}

        {!gameOver ? (
          <div className="flex w-full gap-2">
            <Input
              type="text"
              maxLength={1}
              value={currentGuess}
              onChange={(e) => setCurrentGuess(e.target.value)}
              onKeyPress={(e) => {
                if (e.key === "Enter") {
                  handleGuess()
                }
              }}
              className="flex-1 text-center text-xl uppercase"
              placeholder="输入字母或汉字"
            />
            <Button onClick={handleGuess}>猜测</Button>
          </div>
        ) : (
          <Button onClick={initializeGame} className="w-full">
            再玩一次
          </Button>
        )}
      </CardContent>
    </Card>
  )
}
