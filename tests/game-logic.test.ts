import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  COLUMNS,
  ROWS,
  SHAPES,
  clearFullRows,
  createBoard,
  createPiece,
  hasCollision,
  levelForLines,
  lineClearScore,
  mergePiece,
  rotate,
  shuffledPieceTypes,
} from '../src/game-logic.ts';
import type { Board, PieceType } from '../src/game-logic.ts';

const ALL_TYPES: PieceType[] = ['I', 'O', 'T', 'S', 'Z', 'J', 'L'];

function fullRow(): (PieceType | null)[] {
  return Array<PieceType | null>(COLUMNS).fill('I');
}

function emptyRow(): (PieceType | null)[] {
  return Array<PieceType | null>(COLUMNS).fill(null);
}

describe('createBoard', () => {
  it('creates an empty board with 20 rows and 10 columns', () => {
    const board = createBoard();
    assert.equal(board.length, ROWS);
    for (const row of board) {
      assert.equal(row.length, COLUMNS);
      assert.ok(row.every((cell) => cell === null));
    }
  });

  it('creates independent rows', () => {
    const board = createBoard();
    board[0][0] = 'T';
    assert.equal(board[1][0], null);
  });
});

describe('createPiece', () => {
  it('spawns pieces horizontally centered at the top', () => {
    assert.equal(createPiece('I').x, 3);
    assert.equal(createPiece('I').y, 0);
    assert.equal(createPiece('O').x, 4);
    assert.equal(createPiece('T').x, 3);
  });

  it('copies the shape so the original is never modified', () => {
    const piece = createPiece('T');
    piece.matrix[0][0] = 9;
    assert.equal(SHAPES.T[0][0], 0);
  });
});

describe('shuffledPieceTypes', () => {
  it('returns each of the seven piece types exactly once', () => {
    const bag = shuffledPieceTypes();
    assert.equal(bag.length, 7);
    assert.deepEqual([...bag].sort(), [...ALL_TYPES].sort());
  });

  it('is deterministic for a given random function', () => {
    assert.deepEqual(shuffledPieceTypes(() => 0), shuffledPieceTypes(() => 0));
  });
});

describe('rotate', () => {
  it('rotates a T piece clockwise', () => {
    assert.deepEqual(rotate(SHAPES.T), [[1, 0], [1, 1], [1, 0]]);
  });

  it('turns the horizontal I piece into a vertical one', () => {
    assert.deepEqual(rotate(SHAPES.I), [[1], [1], [1], [1]]);
  });

  it('returns to the original shape after four rotations', () => {
    for (const type of ALL_TYPES) {
      let matrix = SHAPES[type];
      for (let i = 0; i < 4; i++) matrix = rotate(matrix);
      assert.deepEqual(matrix, SHAPES[type]);
    }
  });

  it('leaves the O piece unchanged', () => {
    assert.deepEqual(rotate(SHAPES.O), SHAPES.O);
  });
});

describe('hasCollision', () => {
  it('does not collide when a new piece spawns on an empty board', () => {
    const board = createBoard();
    for (const type of ALL_TYPES) {
      assert.equal(hasCollision(board, createPiece(type)), false);
    }
  });

  it('collides with the left wall', () => {
    const piece = createPiece('O');
    piece.x = 0;
    assert.equal(hasCollision(createBoard(), piece, -1, 0), true);
  });

  it('collides with the right wall', () => {
    const piece = createPiece('O');
    piece.x = COLUMNS - 2;
    assert.equal(hasCollision(createBoard(), piece, 1, 0), true);
  });

  it('collides with the floor', () => {
    const piece = createPiece('O');
    piece.y = ROWS - 2;
    assert.equal(hasCollision(createBoard(), piece, 0, 0), false);
    assert.equal(hasCollision(createBoard(), piece, 0, 1), true);
  });

  it('collides with blocks already on the board', () => {
    const board = createBoard();
    board[5][4] = 'Z';
    const piece = createPiece('O');
    piece.x = 4;
    piece.y = 3;
    assert.equal(hasCollision(board, piece, 0, 0), false);
    assert.equal(hasCollision(board, piece, 0, 1), true);
  });

  it('allows a piece to be partly above the board', () => {
    const piece = createPiece('I');
    piece.y = -1;
    assert.equal(hasCollision(createBoard(), piece), false);
  });

  it('checks a given matrix instead of the current one', () => {
    const piece = createPiece('I');
    piece.x = 0;
    const vertical = rotate(piece.matrix);
    piece.y = ROWS - 3;
    assert.equal(hasCollision(createBoard(), piece, 0, 0, vertical), true);
  });
});

describe('mergePiece', () => {
  it('writes the piece type into the board cells it covers', () => {
    const board = createBoard();
    const piece = createPiece('O');
    piece.x = 0;
    piece.y = ROWS - 2;
    mergePiece(board, piece);
    assert.equal(board[ROWS - 2][0], 'O');
    assert.equal(board[ROWS - 2][1], 'O');
    assert.equal(board[ROWS - 1][0], 'O');
    assert.equal(board[ROWS - 1][1], 'O');
    assert.equal(board[ROWS - 1][2], null);
  });

  it('ignores cells that are above the board', () => {
    const board = createBoard();
    const piece = createPiece('O');
    piece.y = -1;
    mergePiece(board, piece);
    assert.equal(board[0][4], 'O');
    assert.equal(board.flat().filter((cell) => cell !== null).length, 2);
  });
});

describe('clearFullRows', () => {
  it('leaves the board alone when no row is full', () => {
    const board = createBoard();
    board[ROWS - 1][0] = 'T';
    const result = clearFullRows(board);
    assert.equal(result.cleared, 0);
    assert.equal(result.board[ROWS - 1][0], 'T');
  });

  it('clears one full row and keeps the board height', () => {
    const board: Board = createBoard();
    board[ROWS - 1] = fullRow();
    const result = clearFullRows(board);
    assert.equal(result.cleared, 1);
    assert.equal(result.board.length, ROWS);
    assert.deepEqual(result.board[ROWS - 1], emptyRow());
  });

  it('moves the rows above a cleared row down', () => {
    const board: Board = createBoard();
    board[ROWS - 2][3] = 'J';
    board[ROWS - 1] = fullRow();
    const result = clearFullRows(board);
    assert.equal(result.cleared, 1);
    assert.equal(result.board[ROWS - 1][3], 'J');
    assert.equal(result.board[ROWS - 2][3], null);
  });

  it('clears several rows at once', () => {
    const board: Board = createBoard();
    for (let i = 1; i <= 4; i++) board[ROWS - i] = fullRow();
    const result = clearFullRows(board);
    assert.equal(result.cleared, 4);
    assert.equal(result.board.length, ROWS);
    assert.ok(result.board.every((row) => row.every((cell) => cell === null)));
  });

  it('does not clear a row with a single gap', () => {
    const board: Board = createBoard();
    board[ROWS - 1] = fullRow();
    board[ROWS - 1][5] = null;
    assert.equal(clearFullRows(board).cleared, 0);
  });
});

describe('lineClearScore', () => {
  it('awards 100, 300, 500 and 800 points at level 1', () => {
    assert.equal(lineClearScore(0, 1), 0);
    assert.equal(lineClearScore(1, 1), 100);
    assert.equal(lineClearScore(2, 1), 300);
    assert.equal(lineClearScore(3, 1), 500);
    assert.equal(lineClearScore(4, 1), 800);
  });

  it('multiplies the reward by the level', () => {
    assert.equal(lineClearScore(4, 3), 2400);
  });
});

describe('levelForLines', () => {
  it('starts at level 1 and rises every 10 lines', () => {
    assert.equal(levelForLines(0), 1);
    assert.equal(levelForLines(9), 1);
    assert.equal(levelForLines(10), 2);
    assert.equal(levelForLines(25), 3);
  });
});
