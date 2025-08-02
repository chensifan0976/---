"use client"

import { useState, useEffect, useCallback } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { cn } from "@/lib/utils"

// 定义卡片类型
interface CardItem {
  id: number
  value: string
  isFlipped: boolean
  isMatched: boolean
}

// 初始卡片值（可以根据需要增加或修改）
const initialCardValues = ["🍎", "🍌", "🍒", "🍇"]

export default function MemoryGame() {
  const [cards, setCards] = useState<CardItem[]>([])
  const [flippedCards, setFlippedCards] = useState<number[]>([]) // 存储已翻开卡片的ID
  const [matchedPairs, setMatchedPairs] = useState(0)
  const [moves, setMoves] = useState(0)
  const [gameStarted, setGameStarted] = useState(false)
  const [gameWon, setGameWon] = useState(false)

  // 洗牌并初始化游戏
  const initializeGame = useCallback(() => {
    const shuffledCards = [...initialCardValues, ...initialCardValues]
      .sort(() => Math.random() - 0.5)
      .map((value, index) => ({
        id: index,
        value,
        isFlipped: false,
        isMatched: false,
      }))
    setCards(shuffledCards)
    setFlippedCards([])
    setMatchedPairs(0)
    setMoves(0)
    setGameStarted(true)
    setGameWon(false)
  }, [])

  useEffect(() => {
    if (gameStarted && matchedPairs === initialCardValues.length) {
      setGameWon(true)
      setGameStarted(false) // 游戏胜利后停止游戏
    }
  }, [matchedPairs, gameStarted])

  // 处理卡片点击
  const handleCardClick = (clickedCard: CardItem) => {
    if (!gameStarted || clickedCard.isFlipped || clickedCard.isMatched || flippedCards.length === 2) {
      return // 游戏未开始，卡片已翻开/已匹配，或已有两张卡片翻开时，不处理点击
    }

    const newCards = cards.map((card) => (card.id === clickedCard.id ? { ...card, isFlipped: true } : card))
    setCards(newCards)
    setFlippedCards((prev) => [...prev, clickedCard.id])
    setMoves((prev) => prev + 1)
  }

  // 检查翻开的两张卡片是否匹配
  useEffect(() => {
    if (flippedCards.length === 2) {
      const [firstCardId, secondCardId] = flippedCards
      const firstCard = cards.find((card) => card.id === firstCardId)
      const secondCard = cards.find((card) => card.id === secondCardId)

      if (firstCard && secondCard && firstCard.value === secondCard.value) {
        // 匹配成功
        setCards((prevCards) =>
          prevCards.map((card) =>
            card.id === firstCardId || card.id === secondCardId ? { ...card, isMatched: true, isFlipped: true } : card,
          ),
        )
        setMatchedPairs((prev) => prev + 1)
        setFlippedCards([]) // 清空已翻开的卡片
      } else {
        // 不匹配，延迟翻回
        const timeout = setTimeout(() => {
          setCards((prevCards) =>
            prevCards.map((card) =>
              card.id === firstCardId || card.id === secondCardId ? { ...card, isFlipped: false } : card,
            ),
          )
          setFlippedCards([]) // 清空已翻开的卡片
        }, 1000)
        return () => clearTimeout(timeout)
      }
    }
  }, [flippedCards, cards])

  return (
    <Card className="w-full max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle className="text-center">记忆翻牌游戏</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col items-center gap-6">
        {!gameStarted && !gameWon && (
          <Button onClick={initializeGame} className="text-lg px-8 py-4">
            开始游戏
          </Button>
        )}

        {gameWon && (
          <div className="text-center">
            <p className="text-2xl font-bold text-green-600 mb-2">恭喜你！你赢了！</p>
            <p className="text-lg">你用了 {moves} 步完成了游戏。</p>
            <Button onClick={initializeGame} className="mt-4">
              再玩一次
            </Button>
          </div>
        )}

        {gameStarted && (
          <>
            <div className="flex justify-between w-full text-lg font-semibold">
              <span>步数: {moves}</span>
              <span>
                已匹配: {matchedPairs} / {initialCardValues.length}
              </span>
            </div>
            <div className="grid grid-cols-4 gap-3 sm:grid-cols-4 md:grid-cols-4 lg:grid-cols-4">
              {cards.map((card) => (
                <div
                  key={card.id}
                  className={cn(
                    "w-20 h-20 sm:w-24 sm:h-24 md:w-28 md:h-28 lg:w-32 lg:h-32",
                    "flex items-center justify-center rounded-lg cursor-pointer transition-all duration-300",
                    "text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold",
                    card.isFlipped || card.isMatched
                      ? "bg-blue-200 text-blue-800"
                      : "bg-blue-500 hover:bg-blue-600 text-white",
                    card.isMatched && "opacity-50 cursor-default",
                  )}
                  onClick={() => handleCardClick(card)}
                >
                  {card.isFlipped || card.isMatched ? card.value : "?"}
                </div>
              ))}
            </div>
            <Button onClick={initializeGame} className="mt-4">
              重新开始
            </Button>
          </>
        )}
      </CardContent>
    </Card>
  )
}
