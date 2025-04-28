import { Metadata } from "next";
import { redirect } from "next/navigation";
import VerificationForm from "@/components/auth/VerificationForm";

export const metadata: Metadata = {
  title: "Verify Email | Tic Tac Toe",
  description: "Verify your email address to complete registration",
};

export default function VerifyPage({
  searchParams,
}: {
  searchParams: { [key: string]: string | string[] | undefined };
}) {
  // Get the email from the URL query parameters
  const email = typeof searchParams.email === "string" ? searchParams.email : undefined;
  
  // If no email is provided, redirect to signup
  if (!email) {
    redirect("/auth/signup");
  }

  return (
    <div className="space-y-6">
      <div className="space-y-2 text-center">
        <h1 className="text-3xl font-bold">Verify Your Email</h1>
        <p className="text-muted-foreground">
          We've sent a verification code to your email address
        </p>
      </div>
      
      <VerificationForm email={email} />
    </div>
  );
}
