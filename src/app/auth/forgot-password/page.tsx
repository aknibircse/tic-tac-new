// "use client";

import { Metadata } from "next";
import ForgotPasswordForm from "@/components/auth/ForgotPasswordForm";

export const metadata: Metadata = {
  title: "Forgot Password | Tic Tac Toe",
  description: "Reset your Tic Tac Toe account password",
};

export default function ForgotPasswordPage() {
  return (
    <div className="space-y-6">
      <div className="space-y-2 text-center">
        <h1 className="text-3xl font-bold">Forgot your password?</h1>
        <p className="text-muted-foreground">
          Enter your email and we'll send you a password reset link
        </p>
      </div>
      
      <ForgotPasswordForm />
    </div>
  );
}
