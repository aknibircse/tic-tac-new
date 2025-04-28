"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut } from "next-auth/react";
import { 
  LayoutDashboard, 
  User, 
  History, 
  LogOut, 
  Menu, 
  X 
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { cn } from "@/lib/utils";

const navItems = [
  {
    name: "Dashboard",
    href: "/dashboard",
    icon: <LayoutDashboard className="h-5 w-5" />,
  },
  {
    name: "Profile",
    href: "/dashboard/profile",
    icon: <User className="h-5 w-5" />,
  },
  {
    name: "Game History",
    href: "/dashboard/games",
    icon: <History className="h-5 w-5" />,
  },
];

export default function DashboardNavigation() {
  const pathname = usePathname();
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  const handleSignOut = async () => {
    await signOut({ callbackUrl: "/" });
  };

  return (
    <>
      {/* Desktop Navigation */}
      <div className="hidden md:flex md:flex-col md:w-64 md:fixed md:inset-y-0 z-[80] bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-800">
        <div className="flex flex-col h-full">
          <div className="flex h-16 items-center px-6 border-b border-gray-200 dark:border-gray-800">
            <Link href="/dashboard" className="flex items-center gap-2">
              <div className="relative flex h-9 w-9 items-center justify-center rounded-full border-2 border-blue-500 font-bold text-blue-500">
                T
              </div>
              <span className="font-medium text-gray-900 dark:text-gray-100">
                Tic Tac Toe
              </span>
            </Link>
          </div>
          <nav className="flex-1 space-y-1 px-4 py-4">
            {navItems.map((item) => (
              <Link 
                key={item.href} 
                href={item.href}
                className={cn(
                  "flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors",
                  pathname === item.href 
                    ? "bg-gray-100 text-gray-900 dark:bg-gray-800 dark:text-gray-100" 
                    : "text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800"
                )}
              >
                {item.icon}
                {item.name}
              </Link>
            ))}
          </nav>
          <div className="p-4 border-t border-gray-200 dark:border-gray-800">
            <Button 
              variant="outline" 
              className="w-full justify-start gap-2 text-red-600 hover:text-red-700 dark:text-red-500 dark:hover:text-red-400"
              onClick={handleSignOut}
            >
              <LogOut className="h-4 w-4" />
              Sign Out
            </Button>
          </div>
        </div>
      </div>
      
      {/* Mobile Navigation Header */}
      <div className="md:hidden flex h-16 items-center justify-between px-4 border-b border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900">
        <Link href="/dashboard" className="flex items-center gap-2">
          <div className="relative flex h-8 w-8 items-center justify-center rounded-full border-2 border-blue-500 font-bold text-blue-500">
            T
          </div>
          <span className="font-medium text-gray-900 dark:text-gray-100">
            Tic Tac Toe
          </span>
        </Link>
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setMobileNavOpen(!mobileNavOpen)}
          aria-label="Toggle menu"
        >
          {mobileNavOpen ? (
            <X className="h-6 w-6" />
          ) : (
            <Menu className="h-6 w-6" />
          )}
        </Button>
      </div>
      
      {/* Mobile Navigation Overlay */}
      {mobileNavOpen && (
        <div className="md:hidden fixed inset-0 z-[90] bg-white dark:bg-gray-900 pt-16 pb-4 px-4">
          <nav className="space-y-1 py-4">
            {navItems.map((item) => (
              <Link 
                key={item.href} 
                href={item.href}
                onClick={() => setMobileNavOpen(false)}
                className={cn(
                  "flex items-center gap-3 rounded-md px-3 py-3 text-sm font-medium transition-colors",
                  pathname === item.href 
                    ? "bg-gray-100 text-gray-900 dark:bg-gray-800 dark:text-gray-100" 
                    : "text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800"
                )}
              >
                {item.icon}
                {item.name}
              </Link>
            ))}
            <Button 
              variant="outline" 
              className="w-full justify-start gap-2 mt-4 text-red-600 hover:text-red-700 dark:text-red-500 dark:hover:text-red-400"
              onClick={handleSignOut}
            >
              <LogOut className="h-4 w-4" />
              Sign Out
            </Button>
          </nav>
        </div>
      )}
    </>
  );
}

