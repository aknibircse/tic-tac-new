"use client";

import { useState } from "react";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { AlertCircle, Loader2, CheckCircle } from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";

// Form schema
const profileFormSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters").max(50, "Name cannot exceed 50 characters"),
  image: z.string().url("Please enter a valid URL").optional().nullable(),
});

type ProfileFormValues = z.infer<typeof profileFormSchema>;

interface ProfileFormProps {
  user: {
    id: string;
    name: string;
    email: string;
    image?: string | null;
  };
}

export default function ProfileForm({ user }: ProfileFormProps) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ProfileFormValues>({
    resolver: zodResolver(profileFormSchema),
    defaultValues: {
      name: user.name,
      image: user.image || "",
    },
  });

  const onSubmit = async (data: ProfileFormValues) => {
    setLoading(true);
    setError(null);
    setSuccess(null);

    try {
      const response = await fetch("/api/user/profile", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (!response.ok) {
        setError(result.error || "Failed to update profile. Please try again.");
        return;
      }

      setSuccess("Profile updated successfully!");
    } catch (error) {
      setError("An unexpected error occurred. Please try again.");
      console.error("Profile update error:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Profile Information</CardTitle>
        <CardDescription>
          Update your account profile information and email address.
        </CardDescription>
      </CardHeader>
      <CardContent>
        {error && (
          <Alert variant="destructive" className="mb-4">
            <AlertCircle className="h-4 w-4" />
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}
        
        {success && (
          <Alert className="mb-4 bg-green-50 text-green-800 dark:bg-green-900/20 dark:text-green-400 border border-green-200 dark:border-green-800">
            <CheckCircle className="h-4 w-4" />
            <AlertDescription>{success}</AlertDescription>
          </Alert>
        )}
        
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name">Name</Label>
            <Input
              id="name"
              type="text"
              placeholder="Your name"
              {...register("name")}
              disabled={loading}
            />
            {errors.name && (
              <p className="text-sm text-red-500">{errors.name.message}</p>
            )}
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="email">Email (cannot be changed)</Label>
            <Input
              id="email"
              type="email"
              placeholder="Your email"
              value={user.email}
              disabled
              className="bg-muted"
            />
            <p className="text-sm text-muted-foreground">
              Your email address is associated with your account and cannot be changed.
            </p>
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="image">Profile Image URL (optional)</Label>
            <Input
              id="image"
              type="text"
              placeholder="https://example.com/your-image.jpg"
              {...register("image")}
              disabled={loading}
            />
            {errors.image && (
              <p className="text-sm text-red-500">{errors.image.message}</p>
            )}
            <p className="text-sm text-muted-foreground">
              Enter a URL to a publicly accessible image to use as your profile picture.
            </p>
          </div>
          
          <div className="pt-4">
            <Button type="submit" disabled={loading}>
              {loading ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : null}
              {loading ? "Updating..." : "Update Profile"}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}

// "use client";

// import { useState } from "react";
// import { z } from "zod";
// import { useForm } from "react-hook-form";
// import { zodResolver } from "@hookform/resolvers/zod";
// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import { Label } from "@/components/ui/label";
// import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
// import { AlertCircle, Loader2, CheckCircle } from "lucide-react";
// import { Alert, AlertDescription } from "@/components/ui/alert";

// // Form schema
// const profileFormSchema = z.object({
//   name: z.string().min(2, "Name must be at least 2 characters").max(50, "Name cannot exceed 50 characters"),
//   image: z.string().url("Please enter a valid URL").optional().nullable(),
// });

// type ProfileFormValues = z.infer<typeof profileFormSchema>;

// interface ProfileFormProps {
//   user: {
//     id: string;
//     name: string;
//     email: string;
//     image?: string | null;
//   };
// }

// export default function ProfileForm({ user }: ProfileFormProps) {
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState<string | null>(null);
//   const [success, setSuccess] = useState<string | null>(null);

//   const {
//     register,
//     handleSubmit,
//     formState: { errors },
//   } = useForm<ProfileFormValues>({
//     resolver: zodResolver(profileFormSchema),
//     defaultValues: {
//       name: user.name,
//       image: user.image || "",
//     },
//   });

//   const onSubmit = async (data: ProfileFormValues) => {
//     setLoading(true);
//     setError(null);
//     setSuccess(null);

//     try {
//       const response = await fetch("/api/user/profile", {
//         method: "PUT",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify(data),
//       });

//       const result = await response.json();

//       if (!response.ok) {
//         setError(result.error || "Failed to update profile. Please try again.");
//         return;
//       }

//       setSuccess("Profile updated successfully!");
//     } catch (error) {
//       setError("An unexpected error occurred. Please try again.");
//       console.error("Profile update error:", error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <Card>
//       <CardHeader>
//         <CardTitle>Profile Information</CardTitle>
//         <CardDescription>
//           Update your account profile information and email address.
//         </CardDescription>
//       </CardHeader>
//       <CardContent>
//         {error && (
//           <Alert variant="destructive" className="mb-4">
//             <AlertCircle className="h-4 w-4" />
//             <AlertDescription>{error}</AlertDescription>
//           </Alert>
//         )}
        
//         {success && (
//           <Alert className="mb-4 bg-green-50 text-green-800 dark:bg-green-900/20 dark:text-green-400 border border-green-200 dark:border-green-800">
//             <CheckCircle className="h-4 w-4" />
//             <AlertDescription>{success}</AlertDescription>
//           </Alert>
//         )}
        
//         <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
//           <div className="space-y-2">
//             <Label htmlFor="name">Name</Label>
//             <Input
//               id="name"
//               type="text"
//               placeholder="Your name"
//               {...register("name")}
//               disabled={loading}
//             />
//             {errors.name && (
//               <p className="text-sm text-red-500">{errors.name.message}</p>
//             )}
//           </div>
          
//           <div className="space-y-2">
//             <Label htmlFor="email">Email (cannot be changed)</Label>
//             <Input
//               id="email"
//               type="email"
//               placeholder="Your email"
//               value={user.email}
//               disabled
//               className="bg-muted"
//             />
//             <p className="text-sm text-muted-foreground">
//               Your email address is associated with your account and cannot be changed.
//             </p>
//           </div>
          
//           <div className="space-y-2">
//             <Label htmlFor="image">Profile Image URL (optional)</Label>
//             <Input
//               id="image"
//               type="text"
//               placeholder="https://example.com/your-image.jpg"
//               {...register("image")}
//               disabled={loading}
//             />
//             {errors.image && (
//               <p className="text-sm text-red-500">{errors.image.message}</p>
//             )}
//             <p className="text-sm text-muted-foreground">
//               Enter a URL to a publicly accessible image to use as your profile picture.
//             </p>
//           </div>
          
//           <div className="pt-4">
//             <Button type="submit" disabled={loading}>
//               {loading ? (
//                 <Loader2 className="mr-2 h-4 w-4 animate-spin" />
//               ) : null}
//               {loading ? "Updating..." : "Update Profile"}
//             </Button>
//           </div>
//         </form>
//       </CardContent>
//     </Card>
//   );
// }

