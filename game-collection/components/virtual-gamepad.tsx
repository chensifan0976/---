"use client"

import { Button } from "@/components/ui/button"
import { ArrowUp, ArrowDown, ArrowLeft, ArrowRight } from "lucide-react"

interface VirtualGamepadProps {
  onDirectionChange: (direction: { x: number; y: number }) => void
  disabled: boolean
}

export default function VirtualGamepad({ onDirectionChange, disabled }: VirtualGamepadProps) {
  const buttonClass = "w-12 h-12 flex items-center justify-center p-0"

  return (
    <div className="flex flex-col items-center gap-1">
      <Button
        className={buttonClass}
        onClick={() => onDirectionChange({ x: 0, y: -1 })}
        disabled={disabled}
        aria-label="向上"
      >
        <ArrowUp className="w-6 h-6" />
      </Button>
      <div className="flex gap-1">
        <Button
          className={buttonClass}
          onClick={() => onDirectionChange({ x: -1, y: 0 })}
          disabled={disabled}
          aria-label="向左"
        >
          <ArrowLeft className="w-6 h-6" />
        </Button>
        <div className="w-12 h-12 bg-gray-200 rounded-md flex items-center justify-center text-sm text-gray-600">
          中心
        </div>
        <Button
          className={buttonClass}
          onClick={() => onDirectionChange({ x: 1, y: 0 })}
          disabled={disabled}
          aria-label="向右"
        >
          <ArrowRight className="w-6 h-6" />
        </Button>
      </div>
      <Button
        className={buttonClass}
        onClick={() => onDirectionChange({ x: 0, y: 1 })}
        disabled={disabled}
        aria-label="向下"
      >
        <ArrowDown className="w-6 h-6" />
      </Button>
    </div>
  )
}
