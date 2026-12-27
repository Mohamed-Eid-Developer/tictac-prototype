'use client'

import { ArrowLeft, ArrowRight, CircleHelp, RotateCcw, Sparkles, Trophy, X } from 'lucide-react'
import type { Player, PlayerMark } from './game-app'

type ScreenProps = {
  onStart: () => void
  onHowToPlay: () => void
}

export function WelcomeScreen({ onStart, onHowToPlay }: ScreenProps) {
  return (
    <main className="welcome-screen">
      <header className="topbar">
        <div className="brand" aria-label="Grid Club">
          <span className="brand-mark" aria-hidden="true"><span>X</span><i>O</i></span>
          <span>GRID<span className="brand-light"> CLUB</span></span>
        </div>
        <span className="mode-pill"><span className="status-dot" /> TWO PLAYER ARCADE</span>
      </header>

      <section className="welcome-content" aria-labelledby="welcome-title">
        <div className="welcome-copy">
          <p className="eyebrow"><span className="eyebrow-line" /> THE CLASSIC, REIMAGINED</p>
          <h1 id="welcome-title" className="hero-title"><span>TIC TAC</span><span className="title-second">TOE<span className="title-period">.</span></span></h1>
          <p className="hero-subtitle">Challenge Your Mind.<br /><strong>Own the Grid.</strong></p>
          <div className="welcome-actions">
            <button className="button button-primary" onClick={onStart}>START GAME <ArrowRight aria-hidden="true" /></button>
            <button className="button button-secondary" onClick={onHowToPlay}><CircleHelp aria-hidden="true" /> HOW TO PLAY</button>
          </div>
          <div className="welcome-footnote"><span className="footnote-dash" /> TWO PLAYERS. ONE GRID. NO MERCY.</div>
        </div>

        <div className="hero-art" aria-label="Decorative tic-tac-toe board with X and O symbols">
          <div className="orbit orbit-one" />
          <div className="orbit orbit-two" />
          <span className="floating-mark floating-x">X</span>
          <span className="floating-mark floating-o">O</span>
          <span className="sparkle sparkle-a">✳</span>
          <span className="sparkle sparkle-b">✳</span>
          <div className="hero-board" aria-hidden="true">
            {['X', '', 'O', '', 'X', '', 'O', '', ''].map((mark, index) => (
              <div className={`hero-cell ${mark ? `hero-cell-${mark.toLowerCase()}` : ''}`} key={index}>{mark}</div>
            ))}
          </div>
          <div className="art-caption"><span className="caption-dot" /> YOUR MOVE, YOUR MOMENT</div>
        </div>
      </section>

      <footer className="welcome-footer"><span>BUILT FOR THE LOVE OF THE GAME</span><span>EST. EVERY AFTERNOON <span className="footer-star">✳</span></span></footer>
    </main>
  )
}

type SetupScreenProps = {
  players: Player[]
  onNameChange: (index: number, name: string) => void
  onSymbolChange: (index: number, symbol: PlayerMark) => void
  onStart: () => void
  onBack: () => void
}

export function SetupScreen({ players, onNameChange, onSymbolChange, onStart, onBack }: SetupScreenProps) {
  const valid = players.every((player) => player.name.trim()) && players[0].symbol !== players[1].symbol

  return (
    <main className="setup-screen">
      <header className="subpage-header">
        <button className="icon-button" onClick={onBack} aria-label="Back to main menu"><ArrowLeft /></button>
        <div className="brand" aria-label="Grid Club"><span className="brand-mark" aria-hidden="true"><span>X</span><i>O</i></span><span>GRID<span className="brand-light"> CLUB</span></span></div>
        <span className="step-label">PLAYER SETUP <span>01 / 02</span></span>
      </header>
      <section className="setup-content" aria-labelledby="setup-title">
        <p className="eyebrow centered-eyebrow"><span className="eyebrow-line" /> BEFORE THE FIRST MOVE <span className="eyebrow-line" /></p>
        <h1 id="setup-title" className="section-title">Make it <span>personal.</span></h1>
        <p className="section-copy">Pick your names and claim your mark.</p>
        <div className="player-setup-grid">
          {players.map((player, index) => (
            <section className={`player-setup-card player-card-${index + 1}`} key={index} aria-labelledby={`player-${index + 1}-title`}>
              <div className="setup-card-top">
                <div className={`player-avatar avatar-${index + 1}`} aria-hidden="true">{player.symbol}</div>
                <div><p className="player-kicker">PLAYER 0{index + 1}</p><h2 id={`player-${index + 1}-title`}>{index === 0 ? 'First up' : 'Then you'}</h2></div>
                <span className={`avatar-mark avatar-mark-${index + 1}`}>{player.symbol}</span>
              </div>
              <label className="field-label" htmlFor={`player-name-${index}`}>YOUR NAME</label>
              <input
                id={`player-name-${index}`}
                className="name-input"
                value={player.name}
                maxLength={18}
                placeholder={index === 0 ? 'e.g. Alex' : 'e.g. Sam'}
                onChange={(event) => onNameChange(index, event.target.value)}
                autoComplete="off"
              />
              <fieldset className="symbol-fieldset">
                <legend className="field-label">CHOOSE YOUR MARK</legend>
                <div className="symbol-options">
                  {(['X', 'O'] as PlayerMark[]).map((symbol) => (
                    <button
                      type="button"
                      key={symbol}
                      className={`symbol-option ${player.symbol === symbol ? `selected selected-${index + 1}` : ''}`}
                      onClick={() => onSymbolChange(index, symbol)}
                      aria-pressed={player.symbol === symbol}
                      aria-label={`Choose ${symbol}`}
                    >{symbol}</button>
                  ))}
                </div>
              </fieldset>
            </section>
          ))}
        </div>
        <div className="setup-bottom">
          <p className="setup-note">{players[0].symbol === players[1].symbol ? 'Each player needs their own symbol.' : 'No takebacks. Choose wisely.'}</p>
          <button className="button button-primary setup-start" onClick={onStart} disabled={!valid}>LET&apos;S PLAY <ArrowRight aria-hidden="true" /></button>
        </div>
      </section>
      <footer className="setup-footer"><span>LOCAL TWO-PLAYER MODE</span><span>NO ACCOUNT. JUST BRAGGING RIGHTS.</span></footer>
    </main>
  )
}

type GameScreenProps = {
  players: Player[]
  board: (PlayerMark | null)[]
  activePlayer: number
  winner: number | null
  winningLine: number[] | null
  round: number
  scores: number[]
  onMove: (cell: number) => void
  onRestart: () => void
  onMenu: () => void
}

export function GameScreen({ players, board, activePlayer, winner, winningLine, round, scores, onMove, onRestart, onMenu }: GameScreenProps) {
  return (
    <main className="game-screen">
      <header className="game-header">
        <button className="icon-button" onClick={onMenu} aria-label="Back to main menu"><ArrowLeft /></button>
        <div className="brand" aria-label="Grid Club"><span className="brand-mark" aria-hidden="true"><span>X</span><i>O</i></span><span>GRID<span className="brand-light"> CLUB</span></span></div>
        <div className="round-counter"><span>ROUND</span><strong>{String(round).padStart(2, '0')}</strong></div>
      </header>

      <section className="match-layout" aria-label="Tic-tac-toe match">
        <div className="match-heading">
          <p className="eyebrow centered-eyebrow"><span className="eyebrow-line" /> HEAD TO HEAD <span className="eyebrow-line" /></p>
          <h1 className="game-title">The <span>grid</span> is yours.</h1>
          <div className="turn-callout" aria-live="polite">
            <span className={`turn-pulse ${activePlayer === 0 ? 'turn-cyan' : 'turn-purple'}`} />
            {winner !== null ? <><strong>{players[winner].name}</strong> takes the round</> : <><strong>{players[activePlayer].name}</strong>&apos;s turn <span className={`turn-mark turn-mark-${activePlayer + 1}`}>{players[activePlayer].symbol}</span></>}
          </div>
        </div>

        <div className="match-content">
          <aside className="score-rail" aria-label="Player scores">
            {players.map((player, index) => (
              <div className={`score-card ${activePlayer === index && winner === null ? `is-active active-${index + 1}` : ''}`} key={index}>
                <div className={`score-avatar avatar-${index + 1}`}>{player.symbol}</div>
                <div className="score-info"><span className="player-kicker">PLAYER 0{index + 1}</span><strong>{player.name}</strong><span className="score-number">{scores[index]} <small>{scores[index] === 1 ? 'WIN' : 'WINS'}</small></span></div>
                <span className={`score-symbol score-symbol-${index + 1}`}>{player.symbol}</span>
              </div>
            ))}
          </aside>

          <div className="board-wrap">
            <div className="game-board" aria-label="Tic-tac-toe board">
              {board.map((mark, index) => {
                const highlighted = winningLine?.includes(index) ?? false
                const row = Math.floor(index / 3) + 1
                const column = (index % 3) + 1
                return (
                  <button
                    type="button"
                    className={`game-cell ${mark ? `occupied mark-${mark.toLowerCase()}` : ''} ${highlighted ? 'winning-cell' : ''}`}
                    key={index}
                    aria-label={`Row ${row}, column ${column}, ${mark ? mark : 'empty'}`}
                    disabled={Boolean(mark) || winner !== null}
                    onClick={() => onMove(index)}
                  >{mark && <span className={`cell-mark mark-${mark.toLowerCase()}`}>{mark}</span>}</button>
                )
              })}
            </div>
            <p className="board-hint">{winner === null ? 'PICK AN EMPTY SQUARE TO MAKE YOUR MOVE' : 'ROUND COMPLETE · READY FOR A REMATCH?'}</p>
          </div>
        </div>

        <div className="game-controls">
          <button className="button button-secondary control-button" onClick={onRestart}><RotateCcw aria-hidden="true" /> RESTART ROUND</button>
          <span className="control-divider" />
          <button className="button button-quiet control-button" onClick={onMenu}>MAIN MENU <ArrowLeft aria-hidden="true" /></button>
        </div>
      </section>
      <footer className="game-footer"><span>GOOD GAMES, GREAT RIVALS.</span><span>ROUND {String(round).padStart(2, '0')} <span className="footer-star">✳</span></span></footer>
    </main>
  )
}

type OverlayProps = {
  title: string
  description: string
  winner?: Player | null
  draw?: boolean
  onPlayAgain: () => void
  onMenu: () => void
}

export function ResultOverlay({ title, description, winner, draw, onPlayAgain, onMenu }: OverlayProps) {
  return (
    <div className="overlay-backdrop" role="presentation">
      <section className={`result-dialog ${draw ? 'draw-dialog' : ''}`} role="dialog" aria-modal="true" aria-labelledby="result-title" aria-describedby="result-description">
        <button className="dialog-close" onClick={onMenu} aria-label="Close result and return to menu"><X /></button>
        <div className={`result-emblem ${draw ? 'draw-emblem' : ''}`} aria-hidden="true">{draw ? <><span>X</span><i>O</i></> : <><Trophy /><span className="emblem-mark">{winner?.symbol}</span></>}</div>
        {!draw && <div className="confetti" aria-hidden="true">{Array.from({ length: 14 }, (_, index) => <i key={index} style={{ '--i': index } as React.CSSProperties} />)}</div>}
        <p className="eyebrow result-eyebrow">{draw ? 'EVENLY MATCHED' : 'THAT WAS A GOOD ONE'}</p>
        <h2 id="result-title">{title}</h2>
        <p id="result-description" className="result-description">{description}</p>
        <div className="result-actions">
          <button className="button button-primary" onClick={onPlayAgain}><RotateCcw aria-hidden="true" /> PLAY AGAIN</button>
          <button className="button button-secondary" onClick={onMenu}>MAIN MENU <ArrowLeft aria-hidden="true" /></button>
        </div>
        <span className="result-signoff"><Sparkles aria-hidden="true" /> BEST OF THREE? YOU DECIDE.</span>
      </section>
    </div>
  )
}

type HowToProps = { onClose: () => void }

export function HowToPlayModal({ onClose }: HowToProps) {
  const instructions = [
    'Two players take their places at the grid.',
    'Choose your names and claim a different mark: X or O.',
    'Take turns placing your mark in any empty square.',
    'Line up three across, down, or diagonally to win.',
    'Fill the whole grid with no winner? That’s a draw.',
  ]

  return (
    <div className="overlay-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose() }}>
      <section className="howto-dialog" role="dialog" aria-modal="true" aria-labelledby="howto-title">
        <button className="dialog-close" onClick={onClose} aria-label="Close instructions"><X /></button>
        <div className="howto-icon"><CircleHelp /></div>
        <p className="eyebrow result-eyebrow">THE RULES ARE SIMPLE</p>
        <h2 id="howto-title">How to <span>play.</span></h2>
        <ol className="instruction-list">{instructions.map((instruction, index) => <li key={instruction}><span>{String(index + 1).padStart(2, '0')}</span><p>{instruction}</p></li>)}</ol>
        <button className="button button-primary howto-button" onClick={onClose}>GOT IT <ArrowRight aria-hidden="true" /></button>
      </section>
    </div>
  )
}

export type { PlayerMark }
