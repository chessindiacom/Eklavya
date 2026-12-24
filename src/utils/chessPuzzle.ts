export type PieceCode = 'wK' | 'wQ' | 'wR' | 'wB' | 'wN' | 'wP' | 'bK' | 'bQ' | 'bR' | 'bB' | 'bN' | 'bP';

export interface ChessPuzzle {
  id: string;
  title: string;
  subtitle: string;
  prompt: string;
  hint: string;
  turnLabel: string;
  board: Record<string, PieceCode>;
  solutionFrom: string;
  solutionTo: string;
  successNote: string;
}

export const CHESS_PUZZLES: ChessPuzzle[] = [
  {
    id: 'back-rank-mate',
    title: 'Back Rank Mate in 1',
    subtitle: 'White to move · Tactical Warmup',
    prompt: 'Click the White Rook and slide it to deliver instant checkmate.',
    hint: 'Look at the open d-file and Black’s trapped king behind the pawns on g7 and h7.',
    turnLabel: 'White to move',
    board: {
      g8: 'bK',
      f7: 'bP',
      g7: 'bP',
      h7: 'bP',
      d1: 'wR',
      g1: 'wK',
      f2: 'wP',
      g2: 'wP',
      h2: 'wP',
      b6: 'bR',
    },
    solutionFrom: 'd1',
    solutionTo: 'd8',
    successNote: 'Checkmate! Rd8# traps the Black king on the back rank.',
  },
  {
    id: 'royal-knight-fork',
    title: 'Royal Knight Fork',
    subtitle: 'White to move · Motif Practice',
    prompt: 'Find the single knight jump that forks both the King and Rook.',
    hint: 'Jump the knight from e5 to f7 to check the King on e8 and attack the Rook on h8.',
    turnLabel: 'White to move',
    board: {
      e8: 'bK',
      d8: 'bQ',
      h8: 'bR',
      e5: 'wN',
      g1: 'wK',
      g2: 'wP',
      h2: 'wP',
      a7: 'bP',
      b7: 'bP',
    },
    solutionFrom: 'e5',
    solutionTo: 'f7',
    successNote: 'Fork! Nf7 hits both the King on e8 and Rook on h8, winning the exchange.',
  },
  {
    id: 'smother-queen',
    title: 'Queen Mate in 1',
    subtitle: 'White to move · Finish the Game',
    prompt: 'Spot the decisive Queen move supported by the Bishop on c4.',
    hint: 'Black’s f7 square is only guarded by the King — the Bishop covers it too.',
    turnLabel: 'White to move',
    board: {
      e8: 'bK',
      f7: 'bP',
      d7: 'bP',
      h5: 'wQ',
      c4: 'wB',
      e1: 'wK',
      g2: 'wP',
      h2: 'wP',
      d8: 'bQ',
      e7: 'bB',
      g8: 'bN',
      f8: 'bB',
    },
    solutionFrom: 'h5',
    solutionTo: 'f7',
    successNote: 'Checkmate! Qxf7# is the classic Scholar’s Mate pattern protected by Bc4.',
  },
];

export const BOARD_FILES = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'] as const;
export const BOARD_RANKS = [8, 7, 6, 5, 4, 3, 2, 1] as const;

export const PIECE_GLYPHS: Record<PieceCode, string> = {
  wK: '♚',
  wQ: '♛',
  wR: '♜',
  wB: '♝',
  wN: '♞',
  wP: '♟',
  bK: '♚',
  bQ: '♛',
  bR: '♜',
  bB: '♝',
  bN: '♞',
  bP: '♟',
};

export interface PuzzleMoveCheck {
  correct: boolean;
  message: string;
  nextBoard: Record<string, PieceCode>;
}

export function checkPuzzleMove(
  puzzle: ChessPuzzle,
  from: string,
  to: string
): PuzzleMoveCheck {
  const piece = puzzle.board[from];
  if (!piece || !piece.startsWith('w')) {
    return {
      correct: false,
      message: 'Select a White piece first.',
      nextBoard: puzzle.board,
    };
  }

  if (from === puzzle.solutionFrom && to === puzzle.solutionTo) {
    const nextBoard: Record<string, PieceCode> = { ...puzzle.board };
    delete nextBoard[from];
    nextBoard[to] = piece;
    return {
      correct: true,
      message: puzzle.successNote,
      nextBoard,
    };
  }

  return {
    correct: false,
    message: 'Not the strongest move — try another square or reveal the hint.',
    nextBoard: puzzle.board,
  };
}

export function getNextPuzzleIndex(currentIndex: number, total: number): number {
  if (total <= 0) return 0;
  return (currentIndex + 1) % total;
}
