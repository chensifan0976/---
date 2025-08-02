import TicTacToeGame from "@/components/tic-tac-toe"
import GuessTheNumberGame from "@/components/guess-the-number"
import MemoryGame from "@/components/memory-game"
import ClickerGame from "@/components/clicker-game"
import RockPaperScissorsGame from "@/components/rock-paper-scissors-game"
import DiceRollGame from "@/components/dice-roll-game"
import HangmanGame from "@/components/hangman-game"
import WhacAMoleGame from "@/components/whac-a-mole-game"
import SnakeGame from "@/components/snake-game"
import MinesweeperGame from "@/components/minesweeper-game" // 导入新的游戏组件

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-4 md:p-24 bg-gradient-to-br from-purple-50 to-indigo-100">
      <h1 className="text-4xl font-extrabold mb-12 text-gray-800 drop-shadow-lg">小游戏合集</h1>

      <section className="mb-16 w-full max-w-4xl">
        <h2 className="text-3xl font-bold mb-8 text-gray-700 text-center">井字棋 (Tic-Tac-Toe)</h2>
        <TicTacToeGame />
      </section>

      <section className="mb-16 w-full max-w-4xl">
        <h2 className="text-3xl font-bold mb-8 text-gray-700 text-center">猜数字游戏</h2>
        <GuessTheNumberGame />
      </section>

      <section className="mb-16 w-full max-w-4xl">
        <h2 className="text-3xl font-bold mb-8 text-gray-700 text-center">记忆翻牌游戏</h2>
        <MemoryGame />
      </section>

      <section className="mb-16 w-full max-w-4xl">
        <h2 className="text-3xl font-bold mb-8 text-gray-700 text-center">限时点击挑战</h2>
        <ClickerGame />
      </section>

      <section className="mb-16 w-full max-w-4xl">
        <h2 className="text-3xl font-bold mb-8 text-gray-700 text-center">石头剪刀布</h2>
        <RockPaperScissorsGame />
      </section>

      <section className="mb-16 w-full max-w-4xl">
        <h2 className="text-3xl font-bold mb-8 text-gray-700 text-center">掷骰子游戏</h2>
        <DiceRollGame />
      </section>

      <section className="mb-16 w-full max-w-4xl">
        <h2 className="text-3xl font-bold mb-8 text-gray-700 text-center">猜词游戏 (Hangman)</h2>
        <HangmanGame />
      </section>

      <section className="mb-16 w-full max-w-4xl">
        <h2 className="text-3xl font-bold mb-8 text-gray-700 text-center">打地鼠</h2>
        <WhacAMoleGame />
      </section>

      <section className="mb-16 w-full max-w-4xl">
        <h2 className="text-3xl font-bold mb-8 text-gray-700 text-center">贪吃蛇</h2>
        <SnakeGame />
      </section>

      <section className="mb-16 w-full max-w-4xl">
        <h2 className="text-3xl font-bold mb-8 text-gray-700 text-center">扫雷</h2>
        <MinesweeperGame />
      </section>

      {/* 你可以在这里添加更多游戏 */}
    </main>
  )
}
