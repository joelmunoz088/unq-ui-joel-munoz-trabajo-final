interface StopwatchCardProps {
  timeLeft: number;
  turnSeconds: number;
  isGameStarted: boolean;
  isGameOver: boolean;
  isValidating: boolean;
}

export function StopwatchCard({
  timeLeft,
  turnSeconds,
  isGameStarted,
  isGameOver,
  isValidating,
}: StopwatchCardProps) {
  const isDangerTime = isGameStarted && timeLeft <= 5 && !isGameOver;

  const hintText = !isGameStarted
    ? 'Arranca con tu 1ª palabra'
    : isGameOver
    ? '¡Tiempo agotado!'
    : isValidating
    ? 'Consultando diccionario...'
    : 'Se reinicia al acertar';

  return (
    <div
      className={`playful-card stopwatch-card ${
        isDangerTime ? 'stopwatch-danger' : ''
      }`}
    >
      <div className="stopwatch-icon-wrap" aria-hidden="true">
        <svg
          viewBox="0 0 64 64"
          className="stopwatch-svg"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <rect
            x="26"
            y="4"
            width="12"
            height="6"
            rx="3"
            fill="#fb923c"
            stroke="#1e293b"
            strokeWidth="3"
          />
          <line
            x1="32"
            y1="10"
            x2="32"
            y2="15"
            stroke="#1e293b"
            strokeWidth="3"
          />
          <line
            x1="47"
            y1="16"
            x2="51"
            y2="12"
            stroke="#1e293b"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <circle
            cx="32"
            cy="36"
            r="22"
            fill="#fde047"
            stroke="#1e293b"
            strokeWidth="3.5"
          />
          <circle cx="32" cy="36" r="16" fill="#ffffff" />
          <path
            d="M32 24V36L40 40"
            stroke="#ef4444"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="32" cy="36" r="3" fill="#1e293b" />
        </svg>
      </div>

      <span className="card-kicker">CRONÓMETRO</span>
      <div className="stopwatch-time">{timeLeft}s</div>
      <div className="timer-bar-bg">
        <div
          className="timer-bar-fill"
          style={{ width: `${(timeLeft / turnSeconds) * 100}%` }}
        />
      </div>
      <span className="card-hint">{hintText}</span>
    </div>
  );
}