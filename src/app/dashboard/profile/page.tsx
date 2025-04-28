import { Metadata } from "next";
import { getCurrentUser } from "@/lib/auth";
import ProfileForm from "@/components/dashboard/ProfileForm";
import PasswordChangeForm from "@/components/dashboard/PasswordChangeForm";
// import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { User, KeyRound } from "lucide-react";

export const metadata: Metadata = {
  title: "Profile | Tic Tac Toe",
  description: "Manage your Tic Tac Toe account profile and settings",
};

export default async function ProfilePage() {
  const user = await getCurrentUser();
  
  if (!user) {
    return null; // This should be handled by the layout
  }
  
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Account Settings</h1>
        <p className="text-muted-foreground">
          Manage your account settings and preferences.
        </p>
      </div>
      
      <Tabs defaultValue="profile" className="space-y-6">
        <TabsList>
          <TabsTrigger value="profile" className="flex items-center gap-2">
            <User className="h-4 w-4" />
            <span>Profile</span>
          </TabsTrigger>
          <TabsTrigger value="password" className="flex items-center gap-2">
            <KeyRound className="h-4 w-4" />
            <span>Password</span>
          </TabsTrigger>
        </TabsList>
        
        <TabsContent value="profile" className="space-y-6">
          <ProfileForm user={user} />
        </TabsContent>
        
        <TabsContent value="password" className="space-y-6">
          <PasswordChangeForm />
        </TabsContent>
      </Tabs>
    </div>
  );
}

