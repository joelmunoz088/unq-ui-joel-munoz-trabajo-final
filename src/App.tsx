import { useState, useEffect, useRef, type FormEvent } from 'react';
import {
  validateWordInDictionary,
  warmUpDictionaryApi,
} from './services/wordService';
import {
  validateChainLocally,
  getRequiredStartingLetter,
} from './utils/wordRules';
import {
  getLeaderboard,
  saveScoreToLeaderboard,
  type LeaderboardEntry,
} from './utils/leaderboard';
import { StopwatchCard } from './components/StopwatchCard';
import { WordInputCard } from './components/WordInputCard';
import { GameOverCard } from './components/GameOverCard';
import { WordChain } from './components/WordChain';
import { LeaderboardCard } from './components/LeaderboardCard';
import './App.css';

const TURN_SECONDS = 15;

export function App() {
  const [words, setWords] = useState<string[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [timeLeft, setTimeLeft] = useState<number>(TURN_SECONDS);
  const [isGameStarted, setIsGameStarted] = useState(false);
  const [isGameOver, setIsGameOver] = useState(false);
  const [isValidating, setIsValidating] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [isShaking, setIsShaking] = useState(false);
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>(() =>
    getLeaderboard()
  );

  const inputRef = useRef<HTMLInputElement>(null);
  const gameOverRef = useRef(false);
  const scoreSavedRef = useRef(false);

  const score = words.reduce((acc, word) => acc + word.length, 0);
  const requiredLetter =
    words.length > 0 ? getRequiredStartingLetter(words[words.length - 1]) : null;

  // Despertar el servidor de la API apenas carga la pantalla
  useEffect(() => {
    warmUpDictionaryApi();
    inputRef.current?.focus();
  }, []);

  const triggerError = (message: string) => {
    setErrorMsg(message);
    setIsShaking(false);
    window.requestAnimationFrame(() => {
      setIsShaking(true);
    });
    window.setTimeout(() => {
      inputRef.current?.focus();
      inputRef.current?.select();
    }, 0);
  };

  // Control del temporizador de 15 segundos
  useEffect(() => {
    if (!isGameStarted || isGameOver) return;

    const intervalId = window.setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(intervalId);
          gameOverRef.current = true;
          setIsGameOver(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => window.clearInterval(intervalId);
  }, [isGameStarted, isGameOver, words.length]);

  // Guardar puntaje en el Top 10 al finalizar la partida
  useEffect(() => {
    if (isGameOver && !scoreSavedRef.current) {
      scoreSavedRef.current = true;
      if (score > 0) {
        const updated = saveScoreToLeaderboard(score, words.length);
        setLeaderboard(updated);
      }
    }
  }, [isGameOver, score, words.length]);

  // Mantener foco en el input siempre activo
  useEffect(() => {
    if (!isGameOver) {
      inputRef.current?.focus();
    }
  }, [isGameOver, words]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (isGameOver || isValidating) return;

    setErrorMsg(null);

    const localCheck = validateChainLocally(inputValue, words);
    if (!localCheck.valid) {
      triggerError(localCheck.error || 'Palabra inválida.');
      return;
    }

    const candidate = localCheck.cleanWord;

    setIsValidating(true);
    try {
      const exists = await validateWordInDictionary(candidate);

      if (gameOverRef.current) return;

      if (!exists) {
        triggerError('La palabra no existe.');
        return;
      }

      setWords((prev) => [...prev, candidate]);
      setInputValue('');
      setTimeLeft(TURN_SECONDS);
      if (!isGameStarted) {
        setIsGameStarted(true);
      }
      inputRef.current?.focus();
    } catch (err: unknown) {
      if (!gameOverRef.current) {
        triggerError(
          err instanceof Error
            ? err.message
            : 'No se pudo validar la palabra.'
        );
      }
    } finally {
      setIsValidating(false);
    }
  };

  const handleRestart = () => {
    gameOverRef.current = false;
    scoreSavedRef.current = false;
    setWords([]);
    setInputValue('');
    setTimeLeft(TURN_SECONDS);
    setIsGameStarted(false);
    setIsGameOver(false);
    setIsValidating(false);
    setErrorMsg(null);
    setIsShaking(false);
    window.setTimeout(() => inputRef.current?.focus(), 0);
  };

  return (
    <div className="app-wrapper">
      <div className="app-container">
        <header className="game-header">
          <h1 className="game-title">PALABRAS ENCADENADAS</h1>
          <p className="subtitle">
            ¡Formá la cadena más larga antes de que suene el cronómetro!
          </p>
        </header>

        <div className="playful-grid">
          {/* Columna izquierda: Cronómetro + Puntaje */}
          <aside className="side-stats">
            <StopwatchCard
              timeLeft={timeLeft}
              turnSeconds={TURN_SECONDS}
              isGameStarted={isGameStarted}
              isGameOver={isGameOver}
              isValidating={isValidating}
            />

            <div className="mini-stats-row">
              <div className="playful-card score-card">
                <span className="card-kicker">PUNTAJE</span>
                <strong className="big-number score-color">{score}</strong>
                <span className="card-hint">1 pt / letra</span>
              </div>

              <div className="playful-card count-card">
                <span className="card-kicker">CADENA</span>
                <strong className="big-number count-color">{words.length}</strong>
                <span className="card-hint">
                  {words.length === 1 ? 'palabra' : 'palabras'}
                </span>
              </div>
            </div>
          </aside>

          {/* Columna central: Zona de juego y Cadena */}
          <main className="center-stage">
            {isGameOver ? (
              <GameOverCard
                score={score}
                wordsCount={words.length}
                onRestart={handleRestart}
              />
            ) : (
              <WordInputCard
                requiredLetter={requiredLetter}
                inputValue={inputValue}
                isValidating={isValidating}
                errorMsg={errorMsg}
                isShaking={isShaking}
                inputRef={inputRef}
                onInputChange={(val) => {
                  setInputValue(val);
                  if (errorMsg) setErrorMsg(null);
                }}
                onSubmit={handleSubmit}
                onShakeEnd={() => setIsShaking(false)}
              />
            )}

            <WordChain words={words} />
          </main>

          {/* Columna derecha: Leaderboard Top 10 */}
          <LeaderboardCard entries={leaderboard} />
        </div>
      </div>
    </div>
  );
}

export default App;