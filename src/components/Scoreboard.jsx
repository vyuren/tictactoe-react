function Scoreboard({ scores, currentPlayer, winner, isDraw }) {
  const activePlayer = winner || (isDraw ? null : currentPlayer)

  return (
    <section className="scoreboard" aria-label="Placar da partida">
      <div className={`score-card ${activePlayer === 'X' ? 'score-card--active score-card--x' : ''}`}>
        <span className="score-symbol score-symbol--x" aria-hidden="true">×</span>
        <span className="score-label">Jogador X</span>
        <strong className="score-value">{scores.X}</strong>
        {winner === 'X' && <span className="score-result">Vencedor</span>}
      </div>
      <div className={`score-card score-card--draw ${isDraw ? 'score-card--active' : ''}`}>
        <span className="score-label">Empates</span>
        <strong className="score-value">{scores.draws}</strong>
      </div>
      <div className={`score-card ${activePlayer === 'O' ? 'score-card--active score-card--o' : ''}`}>
        <span className="score-symbol score-symbol--o" aria-hidden="true">○</span>
        <span className="score-label">Jogador O</span>
        <strong className="score-value">{scores.O}</strong>
        {winner === 'O' && <span className="score-result">Vencedor</span>}
      </div>
    </section>
  )
}

export default Scoreboard
