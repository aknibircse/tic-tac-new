// "use client";

import { Metadata } from "next";
import SignUpForm from "@/components/auth/SignUpForm";

export const metadata: Metadata = {
  title: "Sign Up | Tic Tac Toe",
  description: "Create a new Tic Tac Toe account",
};

export default function SignUpPage() {
  return (
    <div className="space-y-6">
      <div className="space-y-2 text-center">
        <h1 className="text-3xl font-bold">Create an account</h1>
        <p className="text-muted-foreground">
          Sign up to track your game stats and more
        </p>
      </div>
      
      <SignUpForm />
    </div>
  );
}
