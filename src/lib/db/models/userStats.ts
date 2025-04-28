import mongoose, { Document, Model, Schema, Types } from 'mongoose';

// Define the user stats interface
export interface IUserStats extends Document {
  userId: Types.ObjectId;
  gamesPlayed: number;
  wins: number;
  losses: number;
  draws: number;
  winRate: number;
  updatedAt: Date;
  // Methods
  incrementGamesPlayed: () => Promise<IUserStats>;
  incrementWins: () => Promise<IUserStats>;
  incrementLosses: () => Promise<IUserStats>;
  incrementDraws: () => Promise<IUserStats>;
  calculateWinRate: () => Promise<number>;
}

// Define methods interface for UserStats model
interface UserStatsModel extends Model<IUserStats> {
  findByUserId: (userId: Types.ObjectId | string) => Promise<IUserStats | null>;
  findOrCreateByUserId: (userId: Types.ObjectId | string) => Promise<IUserStats>;
  updateStatsAfterGame: (userId: Types.ObjectId | string, result: 'win' | 'loss' | 'draw') => Promise<IUserStats>;
}

// Create the user stats schema with statics interface
const UserStatsSchema = new Schema<IUserStats, UserStatsModel>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      unique: true,
      index: true,
    },
    gamesPlayed: {
      type: Number,
      default: 0,
      min: 0,
    },
    wins: {
      type: Number,
      default: 0,
      min: 0,
    },
    losses: {
      type: Number,
      default: 0,
      min: 0,
    },
    draws: {
      type: Number,
      default: 0,
      min: 0,
    },
    winRate: {
      type: Number,
      default: 0,
      min: 0,
      max: 100,
    },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

// Method to increment games played
UserStatsSchema.methods.incrementGamesPlayed = async function (): Promise<IUserStats> {
  this.gamesPlayed += 1;
  await this.calculateWinRate();
  return this.save();
};

// Method to increment wins
UserStatsSchema.methods.incrementWins = async function (): Promise<IUserStats> {
  this.wins += 1;
  this.gamesPlayed += 1;
  await this.calculateWinRate();
  return this.save();
};

// Method to increment losses
UserStatsSchema.methods.incrementLosses = async function (): Promise<IUserStats> {
  this.losses += 1;
  this.gamesPlayed += 1;
  await this.calculateWinRate();
  return this.save();
};

// Method to increment draws
UserStatsSchema.methods.incrementDraws = async function (): Promise<IUserStats> {
  this.draws += 1;
  this.gamesPlayed += 1;
  await this.calculateWinRate();
  return this.save();
};

// Method to calculate win rate
UserStatsSchema.methods.calculateWinRate = async function (): Promise<number> {
  if (this.gamesPlayed === 0) {
    this.winRate = 0;
  } else {
    this.winRate = Math.round((this.wins / this.gamesPlayed) * 100);
  }
  return this.winRate;
};

// Static method to find user stats by user ID
UserStatsSchema.statics.findByUserId = function (userId: Types.ObjectId | string) {
  return this.findOne({ userId });
};

// Static method to find or create user stats by user ID
UserStatsSchema.statics.findOrCreateByUserId = async function (userId: Types.ObjectId | string) {
  const userStats = await this.findOne({ userId });
  if (userStats) {
    return userStats;
  }
  
  // Create new user stats
  return this.create({
    userId,
    gamesPlayed: 0,
    wins: 0,
    losses: 0,
    draws: 0,
    winRate: 0,
  });
};

// Static method to update stats after a game
UserStatsSchema.statics.updateStatsAfterGame = async function (
  userId: Types.ObjectId | string,
  result: 'win' | 'loss' | 'draw'
) {
  const userStats = await this.findOrCreateByUserId(userId);
  
  switch (result) {
    case 'win':
      return userStats.incrementWins();
    case 'loss':
      return userStats.incrementLosses();
    case 'draw':
      return userStats.incrementDraws();
    default:
      return userStats;
  }
};

// Ensure UserStatsModel statics are recognized
const existingStats = mongoose.models.UserStats as UserStatsModel;
const UserStats: UserStatsModel = existingStats || mongoose.model<IUserStats, UserStatsModel>('UserStats', UserStatsSchema);

export default UserStats;
