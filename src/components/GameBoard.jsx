function GameBoard({ board, winningLine, onCellClick, disabled }) {
  return (
    <div className="game-board" role="group" aria-label="Tabuleiro 3 por 3">
      {board.map((value, index) => {
        const isWinningCell = winningLine?.includes(index) ?? false

        return (
          <button
            className={[
              'game-cell',
              value ? `game-cell--${value.toLowerCase()}` : '',
              isWinningCell ? 'game-cell--winning' : '',
            ].filter(Boolean).join(' ')}
            key={index}
            type="button"
            onClick={() => onCellClick(index)}
            disabled={disabled || Boolean(value)}
            aria-label={`Casa ${index + 1}${value ? `, ${value}` : ', vazia'}`}
          >
            {value && <span aria-hidden="true">{value === 'X' ? '×' : '○'}</span>}
          </button>
        )
      })}
    </div>
  )
}

export default GameBoard
