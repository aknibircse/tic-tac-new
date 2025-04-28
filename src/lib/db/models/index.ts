import Game from './game';
import UserStats from './userStats';
import User from './user';

// Named exports for individual models
export { User, Game, UserStats };

// Export a models object that can be extended with additional models
const models = { User, Game, UserStats };

export default models;
