import mongoose, { Document, Model, Schema } from 'mongoose';
import bcrypt from 'bcryptjs';

// Define the user interface extending Document
export interface IUser extends Document {
  email: string;
  name: string;
  hashedPassword: string;
  isVerified: boolean;
  verificationToken?: string;
  verificationTokenExpiry?: Date;
  resetPasswordToken?: string;
  resetPasswordTokenExpiry?: Date;
  image?: string;
  createdAt: Date;
  updatedAt: Date;
  comparePassword: (password: string) => Promise<boolean>;
}

// Define methods interface for User model
interface UserModel extends Model<IUser> {
  findByEmail: (email: string) => Promise<IUser | null>;
}

// Create the user schema
const UserSchema = new Schema<IUser>(
  {
    email: {
      type: String,
      required: [true, 'Email is required'],
      unique: true,
      lowercase: true,
      trim: true,
      match: [/^\S+@\S+\.\S+$/, 'Please use a valid email address'],
      index: true,
    },
    name: {
      type: String,
      required: [true, 'Name is required'],
      trim: true,
      minlength: [2, 'Name must be at least 2 characters long'],
      maxlength: [50, 'Name cannot be more than 50 characters long'],
    },
    hashedPassword: {
      type: String,
      required: [true, 'Password is required'],
      minlength: [8, 'Password must be at least 8 characters long'],
    },
    isVerified: {
      type: Boolean,
      default: false,
    },
    verificationToken: {
      type: String,
      required: false,
    },
    verificationTokenExpiry: {
      type: Date,
      required: false,
    },
    resetPasswordToken: {
      type: String,
      required: false,
    },
    resetPasswordTokenExpiry: {
      type: Date,
      required: false,
    },
    image: {
      type: String,
      required: false,
    }
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

// Pre-save hook to hash the password before saving
UserSchema.pre<IUser>('save', async function (next) {
  // Only hash the password if it has been modified (or is new)
  if (!this.isModified('hashedPassword')) return next();

  try {
    // Generate a salt
    const salt = await bcrypt.genSalt(10);
    // Hash the password with the salt
    this.hashedPassword = await bcrypt.hash(this.hashedPassword, salt);
    next();
  } catch (error: any) {
    next(error);
  }
});

// Method to compare password for authentication
UserSchema.methods.comparePassword = async function (
  password: string
): Promise<boolean> {
  return bcrypt.compare(password, this.hashedPassword);
};

// Static method to find a user by email
UserSchema.statics.findByEmail = function (email: string) {
  return this.findOne({ email: email.toLowerCase() });
};

// Create and export the User model
const User: UserModel = (mongoose.models.User as UserModel) ||
  mongoose.model<IUser, UserModel>('User', UserSchema);
export default User;
