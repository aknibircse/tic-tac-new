// "use client";

import { Metadata } from "next";
import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import { Card } from "@/components/ui/card";

export const metadata: Metadata = {
  title: "Authentication | Tic Tac Toe",
  description: "Authentication pages for Tic Tac Toe game",
};

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800">
      <div className="container py-12 sm:py-16 lg:py-20 mx-auto">
        <div className="flex flex-col items-center justify-center w-full">
          {/* App logo/name */}
          <div className="mb-6">
            <Link href="/" className="flex items-center gap-2">
              <div className="relative flex h-10 w-10 items-center justify-center rounded-full border-2 border-blue-500 font-bold text-blue-500 text-xl">
                T
              </div>
              <span className="text-xl font-bold text-gray-800 dark:text-white">
                Tic Tac Toe
              </span>
            </Link>
          </div>
          
          {/* Back to home link */}
          <div className="w-full max-w-md mb-4">
            <Link 
              href="/" 
              className="inline-flex items-center gap-1.5 text-sm text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300"
            >
              <ChevronLeft className="h-3.5 w-3.5" />
              Back to home
            </Link>
          </div>
          
          {/* Auth content card */}
          <Card className="w-full max-w-md p-6 shadow-md">
            {children}
          </Card>
        </div>
      </div>
    </div>
  );
}
