interface WordChainProps {
  words: string[];
}

export function WordChain({ words }: WordChainProps) {
  return (
    <section className="playful-card chain-card">
      <div className="section-header">
        <h2>Cadena de palabras</h2>
        <span className="pill-badge badge-amber">
          {words.length} {words.length === 1 ? 'palabra' : 'palabras'}
        </span>
      </div>

      {words.length === 0 ? (
        <div className="empty-state">
          Todavía no hay palabras en la cadena. ¡Animate con la primera!
        </div>
      ) : (
        <div className="chips-flow">
          {words.map((word, index) => {
            const colorClass = `chip-color-${index % 4}`;
            return (
              <div key={`${word}-${index}`} className="chip-step">
                <span className={`playful-chip ${colorClass}`}>
                  <span className="chip-word">{word}</span>
                  <span className="chip-pts">+{word.length}</span>
                </span>
                {index < words.length - 1 && (
                  <span className="flow-arrow" aria-hidden="true">
                    ➜
                  </span>
                )}
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}