import { useState } from 'react';
import { ArrowUpRight, HelpCircle, RotateCcw, SkipForward } from 'lucide-react';
import {
  BOARD_FILES,
  BOARD_RANKS,
  CHESS_PUZZLES,
  PIECE_GLYPHS,
  checkPuzzleMove,
  getNextPuzzleIndex,
} from '../utils/chessPuzzle';

export function MiniChessBoard() {
  const [puzzleIndex, setPuzzleIndex] = useState(0);
  const puzzle = CHESS_PUZZLES[puzzleIndex];
  const [board, setBoard] = useState(puzzle.board);
  const [selectedSquare, setSelectedSquare] = useState<string | null>(null);
  const [status, setStatus] = useState<'playing' | 'solved' | 'wrong'>('playing');
  const [feedback, setFeedback] = useState<string>(puzzle.prompt);
  const [showHint, setShowHint] = useState(false);
  const [lastMove, setLastMove] = useState<{ from: string; to: string } | null>(null);
  const [shakeKey, setShakeKey] = useState(0);

  const loadPuzzle = (nextIdx: number) => {
    const next = CHESS_PUZZLES[nextIdx];
    setPuzzleIndex(nextIdx);
    setBoard(next.board);
    setSelectedSquare(null);
    setStatus('playing');
    setFeedback(next.prompt);
    setShowHint(false);
    setLastMove(null);
  };

  const handleSquareClick = (square: string) => {
    if (status === 'solved') return;

    const clickedPiece = board[square];

    if (!selectedSquare) {
      if (clickedPiece?.startsWith('w')) {
        setSelectedSquare(square);
        setStatus('playing');
        setFeedback(`Selected ${square.toUpperCase()} — now click the destination square.`);
      } else {
        setFeedback('Click a White piece first to make your move.');
      }
      return;
    }

    if (selectedSquare === square) {
      setSelectedSquare(null);
      setFeedback(puzzle.prompt);
      return;
    }

    // Re-select another White piece smoothly
    if (clickedPiece?.startsWith('w')) {
      setSelectedSquare(square);
      setStatus('playing');
      setFeedback(`Selected ${square.toUpperCase()} — now click the destination square.`);
      return;
    }

    const result = checkPuzzleMove(puzzle, selectedSquare, square);
    if (result.correct) {
      setBoard(result.nextBoard);
      setLastMove({ from: selectedSquare, to: square });
      setSelectedSquare(null);
      setStatus('solved');
      setFeedback(result.message);
    } else {
      setSelectedSquare(null);
      setStatus('wrong');
      setFeedback(result.message);
      setShakeKey((k) => k + 1);
    }
  };

  return (
    <div className="rounded-2xl bg-white border border-[#E2E2DE] p-6 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
      {/* Interactive 8x8 Board */}
      <div className="lg:col-span-6 flex justify-center">
        <div
          key={shakeKey}
          className={`w-full max-w-[400px] aspect-square rounded-xl overflow-hidden border border-[#111315]/15 shadow-xl grid grid-cols-8 grid-rows-8 select-none ${
            status === 'wrong' ? 'animate-board-shake' : ''
          }`}
          role="grid"
          aria-label={`Interactive chess puzzle: ${puzzle.title}`}
        >
          {BOARD_RANKS.map((rank, rIdx) =>
            BOARD_FILES.map((file, cIdx) => {
              const square = `${file}${rank}`;
              const piece = board[square];
              const isLight = (rIdx + cIdx) % 2 === 0;
              const isSelected = selectedSquare === square;
              const isLast = lastMove?.from === square || lastMove?.to === square;
              const isWhitePiece = piece?.startsWith('w');

              return (
                <button
                  key={square}
                  type="button"
                  role="gridcell"
                  onClick={() => handleSquareClick(square)}
                  aria-label={`${square}${piece ? ` ${piece}` : ' empty'}`}
                  className={`relative flex items-center justify-center transition-colors duration-150 cursor-pointer focus-visible:z-10 ${
                    isSelected
                      ? 'bg-[#2563EB]'
                      : isLast
                        ? isLight
                          ? 'bg-[#BFDBFE]'
                          : 'bg-[#60A5FA]'
                        : isLight
                          ? 'bg-[#F1F1EC] hover:bg-[#E2E8F0]'
                          : 'bg-[#2F3542] hover:bg-[#3A4252]'
                  }`}
                >
                  {cIdx === 0 && (
                    <span
                      aria-hidden="true"
                      className={`absolute top-0.5 left-1 text-[9px] font-mono leading-none ${
                        isSelected
                          ? 'text-white/80'
                          : isLight
                            ? 'text-[#52555A]/70'
                            : 'text-white/55'
                      }`}
                    >
                      {rank}
                    </span>
                  )}
                  {rIdx === 7 && (
                    <span
                      aria-hidden="true"
                      className={`absolute bottom-0.5 right-1 text-[9px] font-mono leading-none ${
                        isSelected
                          ? 'text-white/80'
                          : isLight
                            ? 'text-[#52555A]/70'
                            : 'text-white/55'
                      }`}
                    >
                      {file}
                    </span>
                  )}
                  {piece && (
                    <span
                      aria-hidden="true"
                      style={
                        isWhitePiece
                          ? { WebkitTextStroke: '1.25px #111315', paintOrder: 'stroke fill' }
                          : { WebkitTextStroke: '0.6px rgba(255,255,255,0.45)', paintOrder: 'stroke fill' }
                      }
                      className={`text-[clamp(1.45rem,3.6vw,2.4rem)] leading-none transition-transform duration-150 ${
                        isSelected ? 'scale-110' : ''
                      } ${
                        isWhitePiece
                          ? 'text-white drop-shadow-[0_2px_3px_rgba(0,0,0,0.35)]'
                          : 'text-[#0B0C0E] drop-shadow-[0_2px_2px_rgba(0,0,0,0.25)]'
                      }`}
                    >
                      {PIECE_GLYPHS[piece]}
                    </span>
                  )}
                </button>
              );
            })
          )}
        </div>
      </div>

      {/* Puzzle Details & Controls */}
      <div className="lg:col-span-6 space-y-5">
        <div className="space-y-2">
          <p className="text-xs font-medium text-[#5A5E65]">
            Live Interactive Demo
            <span aria-hidden="true" className="mx-2 text-[#B8BBC2]">
              ·
            </span>
            Puzzle {puzzleIndex + 1} of {CHESS_PUZZLES.length}
          </p>
          <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#111315]">
            {puzzle.title}
          </h3>
          <p className="text-xs font-mono text-[#1D4ED8]">{puzzle.subtitle}</p>
        </div>

        <p
          data-testid="chess-feedback"
          className={`text-sm sm:text-[15px] leading-relaxed font-medium transition-colors ${
            status === 'solved'
              ? 'text-[#15803D]'
              : status === 'wrong'
                ? 'text-[#B91C1C]'
                : 'text-[#3F4247]'
          }`}
        >
          {feedback}
        </p>

        {showHint && (
          <p className="text-sm text-[#45484E] bg-[#F6F6F4] border border-[#E2E2DE] rounded-xl p-4 animate-panel-enter">
            <span className="font-semibold text-[#111315]">Hint:</span> {puzzle.hint}
          </p>
        )}

        <div className="flex flex-wrap items-center gap-2.5 pt-1">
          <button
            type="button"
            onClick={() => setShowHint((h) => !h)}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg border border-[#DCDCD7] bg-white text-xs font-semibold text-[#111315] hover:border-[#1D4ED8] hover:text-[#1D4ED8] transition-colors cursor-pointer"
          >
            <HelpCircle className="w-3.5 h-3.5" aria-hidden="true" />
            {showHint ? 'Hide Hint' : 'Show Hint'}
          </button>

          <button
            type="button"
            onClick={() => loadPuzzle(puzzleIndex)}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg border border-[#DCDCD7] bg-white text-xs font-semibold text-[#111315] hover:border-[#111315] transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            Reset
          </button>

          <button
            type="button"
            onClick={() => loadPuzzle(getNextPuzzleIndex(puzzleIndex, CHESS_PUZZLES.length))}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-[#111315] text-white text-xs font-semibold hover:bg-[#1D4ED8] transition-colors cursor-pointer"
          >
            <SkipForward className="w-3.5 h-3.5" aria-hidden="true" />
            Next Puzzle
          </button>
        </div>

        <div className="pt-4 border-t border-[#ECECE8]">
          <a
            href="https://yuktichess.pages.dev"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1D4ED8] hover:text-[#1E40AF] transition-colors"
          >
            Play full chess on YuktiChess (yuktichess.pages.dev)
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  );
}
