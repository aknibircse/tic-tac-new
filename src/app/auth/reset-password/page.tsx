import ResetPasswordForm from "@/components/auth/ResetPasswordForm";

export default function ResetPasswordPage({ searchParams }: any) {
  const token = searchParams.token || "";
  return (
    <div className="space-y-6">
      <div className="space-y-2 text-center">
        <h1 className="text-3xl font-bold">Reset your password</h1>
        <p className="text-muted-foreground">
          Enter your new password to reset your account password.
        </p>
      </div>
      <ResetPasswordForm token={token} />
    </div>
  );
}
