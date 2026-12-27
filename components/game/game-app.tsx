'use client'

import { useState } from 'react'
import { GameScreen, HowToPlayModal, ResultOverlay, SetupScreen, WelcomeScreen } from './game-screens'

export type PlayerMark = 'X' | 'O'
export type Player = { name: string; symbol: PlayerMark }
type GameScreenName = 'welcome' | 'setup' | 'game'

const WINNING_LINES = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8],
  [0, 3, 6], [1, 4, 7], [2, 5, 8],
  [0, 4, 8], [2, 4, 6],
]

const DEFAULT_PLAYERS: Player[] = [
  { name: 'Player One', symbol: 'X' },
  { name: 'Player Two', symbol: 'O' },
]

export default function GameApp() {
  const [screen, setScreen] = useState<GameScreenName>('welcome')
  const [players, setPlayers] = useState<Player[]>(DEFAULT_PLAYERS)
  const [board, setBoard] = useState<(PlayerMark | null)[]>(Array(9).fill(null))
  const [activePlayer, setActivePlayer] = useState(0)
  const [winner, setWinner] = useState<number | null>(null)
  const [winningLine, setWinningLine] = useState<number[] | null>(null)
  const [draw, setDraw] = useState(false)
  const [round, setRound] = useState(1)
  const [scores, setScores] = useState([0, 0])
  const [showInstructions, setShowInstructions] = useState(false)

  function updateName(index: number, name: string) {
    setPlayers((current) => current.map((player, playerIndex) => playerIndex === index ? { ...player, name } : player))
  }

  function updateSymbol(index: number, symbol: PlayerMark) {
    setPlayers((current) => current.map((player, playerIndex) => {
      if (playerIndex === index) return { ...player, symbol }
      if (player.symbol === symbol) return { ...player, symbol: symbol === 'X' ? 'O' : 'X' }
      return player
    }))
  }

  function resetRound(incrementRound = true) {
    setBoard(Array(9).fill(null))
    setWinner(null)
    setWinningLine(null)
    setDraw(false)
    setActivePlayer(0)
    if (incrementRound) setRound((current) => current + 1)
  }

  function makeMove(cell: number) {
    if (board[cell] || winner !== null || draw) return
    const nextBoard = [...board]
    nextBoard[cell] = players[activePlayer].symbol
    setBoard(nextBoard)

    const line = WINNING_LINES.find(([first, second, third]) => nextBoard[first] && nextBoard[first] === nextBoard[second] && nextBoard[first] === nextBoard[third])
    if (line) {
      setWinner(activePlayer)
      setWinningLine(line)
      setScores((current) => current.map((score, index) => index === activePlayer ? score + 1 : score))
      return
    }
    if (nextBoard.every(Boolean)) {
      setDraw(true)
      return
    }
    setActivePlayer((current) => current === 0 ? 1 : 0)
  }

  function returnToMenu() {
    setShowInstructions(false)
    setScreen('welcome')
    resetRound(false)
  }

  return (
    <>
      {screen === 'welcome' && <WelcomeScreen onStart={() => setScreen('setup')} onHowToPlay={() => setShowInstructions(true)} />}
      {screen === 'setup' && <SetupScreen players={players} onNameChange={updateName} onSymbolChange={updateSymbol} onStart={() => { if (players.every((player) => player.name.trim()) && players[0].symbol !== players[1].symbol) { setScores([0, 0]); setRound(1); resetRound(false); setScreen('game') } }} onBack={() => setScreen('welcome')} />}
      {screen === 'game' && <GameScreen players={players} board={board} activePlayer={activePlayer} winner={winner} winningLine={winningLine} round={round} scores={scores} onMove={makeMove} onRestart={() => resetRound()} onMenu={returnToMenu} />}
      {showInstructions && <HowToPlayModal onClose={() => setShowInstructions(false)} />}
      {screen === 'game' && winner !== null && <ResultOverlay title={`${players[winner].name} wins!`} description={`${players[winner].name} lined up three ${players[winner].symbol}s. Nicely played.`} winner={players[winner]} onPlayAgain={() => resetRound()} onMenu={returnToMenu} />}
      {screen === 'game' && draw && <ResultOverlay title="It’s a draw!" description="Nine squares, no winner. You two are too evenly matched." draw onPlayAgain={() => resetRound()} onMenu={returnToMenu} />}
    </>
  )
}
