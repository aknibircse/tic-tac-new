import { DefaultSession } from "next-auth";

// Extend the built-in session types
declare module "next-auth" {
  interface User {
    id: string;
    name: string;
    email: string;
    image?: string;
  }

  interface Session {
    user: {
      id: string;
    } & DefaultSession["user"];
  }
}

// Extend the built-in JWT types
declare module "next-auth/jwt" {
  interface JWT {
    id: string;
  }
}

