import { create } from "zustand"

interface BirdPos {
  x: number
  y: number
  w: number
  h: number
}

interface GameState {
  birdPos: BirdPos
  setBirdPos: (pos: BirdPos) => void
}

export const useGameStore = create<GameState>((set) => ({
  birdPos: { x: 0, y: 0, w: 0, h: 0 },
  setBirdPos: (pos) => set({ birdPos: pos }),
}))
