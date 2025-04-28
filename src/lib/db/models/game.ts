import mongoose, { Document, Model, Schema, Types } from 'mongoose';

// Define game status enum
export enum GameStatus {
  IN_PROGRESS = 'IN_PROGRESS',
  COMPLETED = 'COMPLETED',
  ABANDONED = 'ABANDONED'
}

// Define player type
export type Player = 'X' | 'O';

// Define move interface
export interface IMove {
  position: number;
  player: Player;
  timestamp: Date;
}

// Define player info interface
export interface IPlayerInfo {
  userId: Types.ObjectId | null; // null for guest player
  name: string;
}

// Game document interface
export interface IGame extends Document {
  playerX: IPlayerInfo;
  playerO: IPlayerInfo;
  moves: IMove[];
  winner: Player | 'DRAW' | null;
  startedAt: Date;
  endedAt: Date | null;
  status: GameStatus;
  addMove: (position: number, player: Player) => Promise<IGame>;
  completeGame: (winner: Player | 'DRAW' | null) => Promise<IGame>;
  abandonGame: () => Promise<IGame>;
}

// Game model interface
interface GameModel extends Model<IGame> {
  findRecentByUser: (userId: Types.ObjectId | string, limit?: number) => Promise<IGame[]>;
  findActiveGame: (userId: Types.ObjectId | string) => Promise<IGame | null>;
}

// Create move schema
const MoveSchema = new Schema<IMove>({
  position: {
    type: Number,
    required: true,
    min: 0,
    max: 8, // 0-8 for a 3x3 grid
  },
  player: {
    type: String,
    required: true,
    enum: ['X', 'O'],
  },
  timestamp: {
    type: Date,
    default: Date.now,
  },
});

// Create player info schema
const PlayerInfoSchema = new Schema<IPlayerInfo>({
  userId: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    required: false,
    default: null,
  },
  name: {
    type: String,
    required: true,
  },
});

// Create game schema
const GameSchema = new Schema<IGame>(
  {
    playerX: {
      type: PlayerInfoSchema,
      required: true,
    },
    playerO: {
      type: PlayerInfoSchema,
      required: true,
    },
    moves: {
      type: [MoveSchema],
      default: [],
    },
    winner: {
      type: String,
      enum: ['X', 'O', 'DRAW', null],
      default: null,
    },
    startedAt: {
      type: Date,
      default: Date.now,
    },
    endedAt: {
      type: Date,
      default: null,
    },
    status: {
      type: String,
      enum: Object.values(GameStatus),
      default: GameStatus.IN_PROGRESS,
    },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

// Method to add a move to the game
GameSchema.methods.addMove = async function (
  position: number,
  player: Player
): Promise<IGame> {
  // Validate that the move is valid
  if (position < 0 || position > 8) {
    throw new Error('Invalid position. Must be between 0 and 8.');
  }

  // Check if the position is already taken
  const existingMove = this.moves.find((move: IMove) => move.position === position);
  if (existingMove) {
    throw new Error('Position already taken.');
  }

  // Check if it's the right player's turn
  const lastMove = this.moves[this.moves.length - 1];
  if (this.moves.length > 0 && lastMove.player === player) {
    throw new Error('Not your turn.');
  }

  // Check if the game is in progress
  if (this.status !== GameStatus.IN_PROGRESS) {
    throw new Error('Game is not in progress.');
  }

  // Add the move
  this.moves.push({
    position,
    player,
    timestamp: new Date(),
  });

  // Save the game
  return this.save();
};

// Method to complete a game
GameSchema.methods.completeGame = async function (
  winner: Player | 'DRAW' | null
): Promise<IGame> {
  this.winner = winner;
  this.status = GameStatus.COMPLETED;
  this.endedAt = new Date();
  return this.save();
};

// Method to abandon a game
GameSchema.methods.abandonGame = async function (): Promise<IGame> {
  this.status = GameStatus.ABANDONED;
  this.endedAt = new Date();
  return this.save();
};

// Static method to find recent games by user
GameSchema.statics.findRecentByUser = function (
  userId: Types.ObjectId | string,
  limit: number = 10
) {
  return this.find({
    $or: [
      { 'playerX.userId': userId },
      { 'playerO.userId': userId },
    ],
  })
    .sort({ startedAt: -1 })
    .limit(limit);
};

// Static method to find active game by user
GameSchema.statics.findActiveGame = function (userId: Types.ObjectId | string) {
  return this.findOne({
    $or: [
      { 'playerX.userId': userId },
      { 'playerO.userId': userId },
    ],
    status: GameStatus.IN_PROGRESS,
  });
};

// Ensure GameModel statics are recognized
const existingGame = mongoose.models.Game as GameModel;
const Game: GameModel = existingGame || mongoose.model<IGame, GameModel>('Game', GameSchema);

export default Game;
