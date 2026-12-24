import assert from 'node:assert/strict';
import test from 'node:test';
import { CHESS_PUZZLES, checkPuzzleMove, getNextPuzzleIndex } from './chessPuzzle';

test('checkPuzzleMove validates winning solution move and moves the piece', () => {
  const puzzle = CHESS_PUZZLES[0];
  const win = checkPuzzleMove(puzzle, 'd1', 'd8');
  assert.equal(win.correct, true);
  assert.equal(win.nextBoard.d1, undefined);
  assert.equal(win.nextBoard.d8, 'wR');
});

test('checkPuzzleMove rejects wrong moves and keeps board intact', () => {
  const puzzle = CHESS_PUZZLES[1];
  const wrong = checkPuzzleMove(puzzle, 'e5', 'c6');
  assert.equal(wrong.correct, false);
  assert.equal(wrong.nextBoard.e5, 'wN');
  assert.equal(wrong.nextBoard.c6, undefined);
});

test('checkPuzzleMove rejects selecting black pieces', () => {
  const puzzle = CHESS_PUZZLES[2];
  const bad = checkPuzzleMove(puzzle, 'e8', 'f7');
  assert.equal(bad.correct, false);
  assert.match(bad.message, /White piece/i);
});

test('getNextPuzzleIndex wraps cleanly', () => {
  assert.equal(getNextPuzzleIndex(0, 3), 1);
  assert.equal(getNextPuzzleIndex(2, 3), 0);
  assert.equal(getNextPuzzleIndex(0, 0), 0);
});
