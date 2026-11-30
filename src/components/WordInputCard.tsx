import type { FormEvent, RefObject } from 'react';

interface WordInputCardProps {
  requiredLetter: string | null;
  inputValue: string;
  isValidating: boolean;
  errorMsg: string | null;
  isShaking: boolean;
  inputRef: RefObject<HTMLInputElement | null>;
  onInputChange: (value: string) => void;
  onSubmit: (e: FormEvent) => void;
  onShakeEnd: () => void;
}

export function WordInputCard({
  requiredLetter,
  inputValue,
  isValidating,
  errorMsg,
  isShaking,
  inputRef,
  onInputChange,
  onSubmit,
  onShakeEnd,
}: WordInputCardProps) {
  return (
    <section
      className={`playful-card input-card ${isShaking ? 'shake-anim' : ''}`}
      onAnimationEnd={onShakeEnd}
    >
      <div className="prompt-banner">
        {requiredLetter ? (
          <>
            <span>Tu palabra debe empezar con:</span>
            <span className="target-letter-tile">
              {requiredLetter.toUpperCase()}
            </span>
          </>
        ) : (
          <span>¡Escribí cualquier palabra válida para empezar!</span>
        )}
      </div>

      <form onSubmit={onSubmit} className="playful-form">
        <input
          ref={inputRef}
          type="text"
          className={`playful-input ${errorMsg ? 'has-error' : ''}`}
          placeholder={
            requiredLetter
              ? `Palabra con "${requiredLetter.toUpperCase()}"...`
              : 'Ej: casa...'
          }
          value={inputValue}
          onChange={(e) => {
            if (isValidating) return;
            onInputChange(e.target.value);
          }}
          autoComplete="off"
          autoCorrect="off"
          spellCheck={false}
        />
        <button
          type="submit"
          className="btn-3d btn-cyan"
          disabled={isValidating || !inputValue.trim()}
        >
          {isValidating ? 'VALIDANDO...' : '¡ENVIAR!'}
        </button>
      </form>

      {errorMsg && (
        <div className="playful-error" role="alert">
          {errorMsg}
        </div>
      )}
    </section>
  );
}