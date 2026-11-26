import { useState } from 'react'
import GameBoard from './components/GameBoard.jsx'
import Scoreboard from './components/Scoreboard.jsx'
import { getWinningLine } from './utils/game.js'
import './App.css'

const createEmptyBoard = () => Array(9).fill(null)

function App() {
  const [board, setBoard] = useState(createEmptyBoard)
  const [currentPlayer, setCurrentPlayer] = useState('X')
  const [scores, setScores] = useState({ X: 0, O: 0, draws: 0 })

  const winningLine = getWinningLine(board)
  const winner = winningLine ? board[winningLine[0]] : null
  const isDraw = !winner && board.every(Boolean)

  function handleCellClick(index) {
    if (board[index] || winner || isDraw) return

    const nextBoard = [...board]
    nextBoard[index] = currentPlayer
    setBoard(nextBoard)

    const nextWinningLine = getWinningLine(nextBoard)
    if (nextWinningLine) {
      setScores((currentScores) => ({
        ...currentScores,
        [currentPlayer]: currentScores[currentPlayer] + 1,
      }))
    } else if (nextBoard.every(Boolean)) {
      setScores((currentScores) => ({
        ...currentScores,
        draws: currentScores.draws + 1,
      }))
    } else {
      setCurrentPlayer(currentPlayer === 'X' ? 'O' : 'X')
    }
  }

  function handleNewRound() {
    setBoard(createEmptyBoard())
    setCurrentPlayer('X')
  }

  function handleResetScores() {
    handleNewRound()
    setScores({ X: 0, O: 0, draws: 0 })
  }

  let gameMessage = `Vez de ${currentPlayer}`
  if (winner) gameMessage = `${winner} venceu!`
  else if (isDraw) gameMessage = 'Deu velha!'

  return (
    <main className="page-shell">
      <div className="game-card">
        <header className="game-header">
          <div className="brand-mark" aria-hidden="true">
            <span className="brand-x">×</span>
            <span className="brand-o">○</span>
          </div>
          <p className="eyebrow">JOGO CLÁSSICO</p>
          <h1>Jogo da velha</h1>
          <p className="intro">Uma partida leve, só entre vocês.</p>
        </header>

        <Scoreboard
          scores={scores}
          currentPlayer={currentPlayer}
          winner={winner}
          isDraw={isDraw}
        />

        <section className="play-area" aria-label="Área do jogo">
          <div className="turn-indicator" aria-live="polite">
            <span
              className={`turn-symbol ${winner ? 'turn-symbol--winner' : ''}`}
              aria-hidden="true"
            >
              {winner || currentPlayer}
            </span>
            <span>{gameMessage}</span>
            {(winner || isDraw) && <span className="round-finished">Rodada encerrada</span>}
          </div>

          <GameBoard
            board={board}
            winningLine={winningLine}
            onCellClick={handleCellClick}
            disabled={Boolean(winner) || isDraw}
          />

          <div className="game-actions">
            <button className="new-round-button" onClick={handleNewRound}>
              <span aria-hidden="true">↻</span>
              Nova rodada
            </button>
            <button className="reset-button" onClick={handleResetScores}>
              Zerar placar
            </button>
          </div>
        </section>

        <footer className="game-footer">
          <span className="legend-dot legend-dot--x" aria-hidden="true" />
          <span>X começa</span>
          <span className="footer-divider" aria-hidden="true">·</span>
          <span>Melhor de todas</span>
        </footer>
      </div>
      <p className="page-caption">Feito para uma pausa gostosa.</p>
    </main>
  )
}

export default App
