interface GameOverCardProps {
  score: number;
  wordsCount: number;
  onRestart: () => void;
}

export function GameOverCard({
  score,
  wordsCount,
  onRestart,
}: GameOverCardProps) {
  return (
    <section className="playful-card gameover-card">
      <span className="pill-badge badge-red">PARTIDA FINALIZADA</span>
      <h2>¡Se acabó el tiempo!</h2>
      <div className="gameover-metrics">
        <div className="metric-box">
          <span>Puntaje final</span>
          <strong>{score} pts</strong>
        </div>
        <div className="metric-box">
          <span>Palabras encadenadas</span>
          <strong>{wordsCount}</strong>
        </div>
      </div>
      <button type="button" className="btn-3d btn-cyan" onClick={onRestart}>
        ¡JUGAR DE NUEVO!
      </button>
    </section>
  );
}