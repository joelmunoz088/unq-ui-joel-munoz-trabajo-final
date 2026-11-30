import type { LeaderboardEntry } from '../utils/leaderboard';

interface LeaderboardCardProps {
  entries: LeaderboardEntry[];
}

export function LeaderboardCard({ entries }: LeaderboardCardProps) {
  return (
    <aside className="playful-card leaderboard-card">
      <div className="section-header">
        <h2>LEADERBOARD</h2>
        <span className="pill-badge badge-blue">TOP 10</span>
      </div>

      {entries.length === 0 ? (
        <div className="empty-state">
          Terminá una partida para guardar tu récord acá.
        </div>
      ) : (
        <ol className="playful-ranking">
          {entries.map((entry, idx) => (
            <li key={entry.id} className="ranking-row">
              <span className={`rank-medal medal-${idx + 1}`}>
                {idx + 1}
              </span>
              <div className="ranking-details">
                <strong>{entry.wordsCount} palabras</strong>
                <small>{entry.date}</small>
              </div>
              <span className="ranking-score">{entry.score}</span>
            </li>
          ))}
        </ol>
      )}
    </aside>
  );
}