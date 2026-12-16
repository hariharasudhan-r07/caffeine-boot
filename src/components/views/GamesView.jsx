import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  Play,
  RotateCcw,
  Pause,
  ArrowUp,
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  Zap,
  Trophy,
} from 'lucide-react';

const GRID_SIZE = 14;
const INITIAL_SNAKE = [
  { x: 6, y: 7 },
  { x: 5, y: 7 },
  { x: 4, y: 7 },
];

export function GamesView() {
  const [activeGame, setActiveGame] = useState('snake');

  return (
    <div className="space-y-4">
      {/* Arcade Switcher */}
      <div className="flex items-center justify-between gap-3 flex-wrap">
        <div role="tablist" aria-label="Arcade Games" className="flex gap-1.5">
          <button
            type="button"
            role="tab"
            aria-selected={activeGame === 'snake'}
            onClick={() => setActiveGame('snake')}
            className={`px-3 py-1 rounded-full font-mono text-[10px] font-bold transition-colors cursor-pointer ${
              activeGame === 'snake'
                ? 'bg-[#FF5500] text-black'
                : 'bg-[#111111] border border-[#262626] text-white/75 hover:border-[#FF5500]/60'
            }`}
          >
            01 // CYBER SNAKE
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeGame === 'reflex'}
            onClick={() => setActiveGame('reflex')}
            className={`px-3 py-1 rounded-full font-mono text-[10px] font-bold transition-colors cursor-pointer ${
              activeGame === 'reflex'
                ? 'bg-[#FF5500] text-black'
                : 'bg-[#111111] border border-[#262626] text-white/75 hover:border-[#FF5500]/60'
            }`}
          >
            02 // REFLEX GRID
          </button>
        </div>

        <span className="font-mono text-[10px] text-white/45">
          CAFFEINE ARCADE // 60FPS
        </span>
      </div>

      {activeGame === 'snake' ? <CyberSnake /> : <ReflexGrid />}
    </div>
  );
}

function CyberSnake() {
  const [snake, setSnake] = useState(INITIAL_SNAKE);
  const [food, setFood] = useState({ x: 10, y: 7 });
  const [running, setRunning] = useState(false);
  const [gameOver, setGameOver] = useState(false);
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(() => {
    try {
      return Number(localStorage.getItem('caffeine_snake_best') || 0);
    } catch {
      return 0;
    }
  });

  const dirRef = useRef({ x: 1, y: 0 });
  const nextDirRef = useRef({ x: 1, y: 0 });

  const spawnFood = useCallback((occupied) => {
    let candidate;
    let guard = 0;
    do {
      candidate = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      };
      guard++;
    } while (
      guard < 200 &&
      occupied.some((seg) => seg.x === candidate.x && seg.y === candidate.y)
    );
    return candidate;
  }, []);

  const resetGame = useCallback(() => {
    setSnake(INITIAL_SNAKE);
    setFood({ x: 10, y: 7 });
    dirRef.current = { x: 1, y: 0 };
    nextDirRef.current = { x: 1, y: 0 };
    setScore(0);
    setGameOver(false);
    setRunning(true);
  }, []);

  const setDirection = useCallback((nx, ny) => {
    const cur = dirRef.current;
    // Prevent 180-degree reversal
    if (cur.x + nx === 0 && cur.y + ny === 0) return;
    nextDirRef.current = { x: nx, y: ny };
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      const key = e.key.toLowerCase();
      if (['arrowup', 'arrowdown', 'arrowleft', 'arrowright', 'w', 'a', 's', 'd'].includes(key)) {
        if (key === 'arrowup' || key === 'w') {
          e.preventDefault();
          setDirection(0, -1);
        } else if (key === 'arrowdown' || key === 's') {
          e.preventDefault();
          setDirection(0, 1);
        } else if (key === 'arrowleft' || key === 'a') {
          e.preventDefault();
          setDirection(-1, 0);
        } else if (key === 'arrowright' || key === 'd') {
          e.preventDefault();
          setDirection(1, 0);
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [setDirection]);

  useEffect(() => {
    if (!running || gameOver) return;
    const tick = setInterval(() => {
      setSnake((prev) => {
        const dir = nextDirRef.current;
        dirRef.current = dir;
        const head = {
          x: (prev[0].x + dir.x + GRID_SIZE) % GRID_SIZE,
          y: (prev[0].y + dir.y + GRID_SIZE) % GRID_SIZE,
        };

        const ate = head.x === food.x && head.y === food.y;
        const bodyToCheck = ate ? prev : prev.slice(0, -1);
        if (bodyToCheck.some((seg) => seg.x === head.x && seg.y === head.y)) {
          setGameOver(true);
          setRunning(false);
          return prev;
        }

        const nextSnake = ate ? [head, ...prev] : [head, ...prev.slice(0, -1)];
        if (ate) {
          setScore((s) => {
            const nextScore = s + 10;
            if (nextScore > highScore) {
              setHighScore(nextScore);
              try {
                localStorage.setItem('caffeine_snake_best', String(nextScore));
              } catch {
                // ignore storage errors
              }
            }
            return nextScore;
          });
          setFood(spawnFood(nextSnake));
        }
        return nextSnake;
      });
    }, 125);

    return () => clearInterval(tick);
  }, [running, gameOver, food, highScore, spawnFood]);

  return (
    <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
      {/* Playfield */}
      <div className="md:col-span-7 flex flex-col items-center">
        <div
          className="relative w-full max-w-[300px] aspect-square rounded-2xl bg-[#050505] border border-[#262626] p-1.5 grid gap-[2px]"
          style={{
            gridTemplateColumns: `repeat(${GRID_SIZE}, minmax(0, 1fr))`,
            gridTemplateRows: `repeat(${GRID_SIZE}, minmax(0, 1fr))`,
          }}
        >
          {Array.from({ length: GRID_SIZE * GRID_SIZE }, (_, idx) => {
            const x = idx % GRID_SIZE;
            const y = Math.floor(idx / GRID_SIZE);
            const isHead = snake[0].x === x && snake[0].y === y;
            const isBody = !isHead && snake.some((s) => s.x === x && s.y === y);
            const isFood = food.x === x && food.y === y;

            return (
              <div
                key={idx}
                className={`rounded-[2px] transition-colors ${
                  isHead
                    ? 'bg-white'
                    : isBody
                    ? 'bg-[#FF5500]'
                    : isFood
                    ? 'bg-[#FF5500] animate-pulse shadow-[0_0_8px_#FF5500]'
                    : 'bg-[#101010]'
                }`}
              />
            );
          })}

          {/* Overlay when paused or game over */}
          {(!running || gameOver) && (
            <div className="absolute inset-0 bg-black/75 backdrop-blur-[2px] rounded-2xl flex flex-col items-center justify-center p-4 text-center">
              <p className="font-mono text-xs font-bold tracking-wider text-white uppercase">
                {gameOver ? 'SEGMENT FAULT // GAME OVER' : 'READY TO RUN'}
              </p>
              <p className="mt-1 font-mono text-[10px] text-[#FF5500]">
                SCORE: {score}
              </p>
              <button
                type="button"
                onClick={gameOver ? resetGame : () => setRunning(true)}
                className="mt-3 inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#FF5500] text-black font-mono text-xs font-bold cursor-pointer"
              >
                {gameOver ? (
                  <>
                    <RotateCcw className="w-3.5 h-3.5" />
                    Restart
                  </>
                ) : (
                  <>
                    <Play className="w-3.5 h-3.5" />
                    Start Game
                  </>
                )}
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Controls & Scoreboard */}
      <div className="md:col-span-5 space-y-3">
        <div className="grid grid-cols-2 gap-2">
          <div className="rounded-xl bg-[#111111] border border-[#262626] p-3">
            <div className="font-mono text-[9px] text-white/45">SCORE</div>
            <div className="mt-1 font-mono text-lg font-bold text-[#FF5500] tabular-nums">
              {score}
            </div>
          </div>
          <div className="rounded-xl bg-[#111111] border border-[#262626] p-3">
            <div className="font-mono text-[9px] text-white/45 flex items-center gap-1">
              <Trophy className="w-3 h-3 text-[#FF5500]" />
              BEST
            </div>
            <div className="mt-1 font-mono text-lg font-bold text-white tabular-nums">
              {highScore}
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => (gameOver ? resetGame() : setRunning((v) => !v))}
            className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 rounded-xl bg-[#111111] border border-[#262626] hover:border-[#FF5500] font-mono text-xs text-white cursor-pointer"
          >
            {running ? <Pause className="w-3.5 h-3.5 text-[#FF5500]" /> : <Play className="w-3.5 h-3.5 text-[#FF5500]" />}
            {running ? 'Pause' : 'Play'}
          </button>
          <button
            type="button"
            onClick={resetGame}
            className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 rounded-xl bg-[#111111] border border-[#262626] hover:border-[#FF5500] font-mono text-xs text-white cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5 text-[#FF5500]" />
            Reset
          </button>
        </div>

        {/* Tactile D-Pad (touch + click friendly) */}
        <div className="rounded-2xl bg-[#111111] border border-[#262626] p-3 flex flex-col items-center gap-1.5">
          <button
            type="button"
            onClick={() => setDirection(0, -1)}
            aria-label="Move Up"
            className="w-10 h-9 rounded-lg bg-black border border-[#262626] hover:border-[#FF5500] flex items-center justify-center text-white cursor-pointer"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
          <div className="flex gap-1.5">
            <button
              type="button"
              onClick={() => setDirection(-1, 0)}
              aria-label="Move Left"
              className="w-10 h-9 rounded-lg bg-black border border-[#262626] hover:border-[#FF5500] flex items-center justify-center text-white cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setDirection(0, 1)}
              aria-label="Move Down"
              className="w-10 h-9 rounded-lg bg-black border border-[#262626] hover:border-[#FF5500] flex items-center justify-center text-white cursor-pointer"
            >
              <ArrowDown className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setDirection(1, 0)}
              aria-label="Move Right"
              className="w-10 h-9 rounded-lg bg-black border border-[#262626] hover:border-[#FF5500] flex items-center justify-center text-white cursor-pointer"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
          <p className="font-mono text-[9px] text-white/40 mt-1">
            WASD / ARROWS OR D-PAD
          </p>
        </div>
      </div>
    </div>
  );
}

function ReflexGrid() {
  const [activeCell, setActiveCell] = useState(5);
  const [playing, setPlaying] = useState(false);
  const [timeLeft, setTimeLeft] = useState(15);
  const [hits, setHits] = useState(0);
  const [best, setBest] = useState(0);

  useEffect(() => {
    if (!playing) return;
    const timer = setInterval(() => {
      setTimeLeft((t) => {
        if (t <= 1) {
          setPlaying(false);
          return 0;
        }
        return t - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [playing]);

  const startRound = () => {
    setHits(0);
    setTimeLeft(15);
    setActiveCell(Math.floor(Math.random() * 16));
    setPlaying(true);
  };

  const handleCellTap = (idx) => {
    if (!playing || idx !== activeCell) return;
    setHits((h) => {
      const next = h + 1;
      if (next > best) setBest(next);
      return next;
    });
    let nextCell = Math.floor(Math.random() * 16);
    if (nextCell === activeCell) nextCell = (activeCell + 5) % 16;
    setActiveCell(nextCell);
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
      <div className="md:col-span-7 flex justify-center">
        <div className="w-full max-w-[280px] aspect-square rounded-2xl bg-[#050505] border border-[#262626] p-2 grid grid-cols-4 gap-2">
          {Array.from({ length: 16 }, (_, idx) => {
            const isTarget = playing && idx === activeCell;
            return (
              <button
                key={idx}
                type="button"
                onClick={() => handleCellTap(idx)}
                aria-label={`Reflex cell ${idx + 1}`}
                className={`rounded-xl border transition-all cursor-pointer ${
                  isTarget
                    ? 'bg-[#FF5500] border-white shadow-[0_0_16px_rgba(255,85,0,0.75)] scale-95'
                    : 'bg-[#111111] border-[#222222] hover:border-[#333]'
                }`}
              />
            );
          })}
        </div>
      </div>

      <div className="md:col-span-5 space-y-3">
        <div className="grid grid-cols-3 gap-2">
          <div className="rounded-xl bg-[#111111] border border-[#262626] p-3">
            <div className="font-mono text-[9px] text-white/45">TIME</div>
            <div className="mt-1 font-mono text-base font-bold text-white tabular-nums">
              {timeLeft}s
            </div>
          </div>
          <div className="rounded-xl bg-[#111111] border border-[#262626] p-3">
            <div className="font-mono text-[9px] text-white/45">HITS</div>
            <div className="mt-1 font-mono text-base font-bold text-[#FF5500] tabular-nums">
              {hits}
            </div>
          </div>
          <div className="rounded-xl bg-[#111111] border border-[#262626] p-3">
            <div className="font-mono text-[9px] text-white/45">BEST</div>
            <div className="mt-1 font-mono text-base font-bold text-white tabular-nums">
              {best}
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={startRound}
          className="w-full inline-flex items-center justify-center gap-2 py-2.5 rounded-xl bg-[#FF5500] hover:bg-[#ff6a1f] text-black font-mono text-xs font-bold cursor-pointer"
        >
          <Zap className="w-3.5 h-3.5" />
          {playing ? 'Restart 15s Sprint' : 'Start 15s Reflex Test'}
        </button>

        <p className="font-mono text-[10px] text-white/55 leading-relaxed">
          Tap each highlighted <span className="text-[#FF5500]">#FF5500</span> node as fast as possible before the 15s timer hits zero.
        </p>
      </div>
    </div>
  );
}
