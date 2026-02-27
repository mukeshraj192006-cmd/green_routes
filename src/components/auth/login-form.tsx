"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { HardHat, Shield, User, Mail, Lock, IdCard, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useToast } from "@/hooks/use-toast";
import { signInWithEmailAndPassword } from "firebase/auth";
import { getAuth } from "firebase/auth";
import { doc, getDoc, getFirestore } from "firebase/firestore";

export function LoginForm() {
  const router = useRouter();
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent, role: string) => {
    e.preventDefault();
    setLoading(true);

    const auth = getAuth();
    const db = getFirestore();
    const formData = new FormData(e.currentTarget as HTMLFormElement);
    const email = formData.get("email") as string;
    const password = formData.get("password") as string;
    const workerName = formData.get("worker-name") as string;
    const idNo = formData.get("id-no") as string;

    try {
      // For Household and Admin, we use standard email/pass
      // For Worker, in a real MVP we'd map ID to an email or use a custom lookup
      // Here we simulate the login for demonstration since we can't create complex auth logic instantly
      const targetEmail = role === 'worker' ? `${idNo}@worker.greenroutes.com` : email;
      const targetPass = role === 'worker' ? idNo : password;

      const userCredential = await signInWithEmailAndPassword(auth, targetEmail, targetPass);
      const userDoc = await getDoc(doc(db, "users", userCredential.user.uid));
      
      if (userDoc.exists()) {
        const userData = userDoc.data();
        if (userData.role !== role) {
          throw new Error("Invalid role for this login type.");
        }

        toast({
          title: "Logged in successfully",
          description: `Welcome back, ${userData.name}!`,
        });

        if (role === 'worker') {
          router.push("/worker/dashboard");
        } else if (role === 'admin') {
          router.push("/admin/dashboard");
        } else {
          router.push("/user/dashboard");
        }
      } else {
        throw new Error("User profile not found.");
      }
    } catch (error: any) {
      toast({
        variant: "destructive",
        title: "Login Failed",
        description: error.message || "Please check your credentials.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="z-10 mt-8 w-full max-w-md shadow-2xl bg-background/95 backdrop-blur">
      <CardHeader className="text-center">
        <CardTitle className="font-headline text-3xl">GreenRoutes Login</CardTitle>
        <CardDescription>Secure access for a cleaner Madurai</CardDescription>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="household" className="w-full">
          <TabsList className="grid w-full grid-cols-3 mb-6">
            <TabsTrigger value="household">User</TabsTrigger>
            <TabsTrigger value="worker">Worker</TabsTrigger>
            <TabsTrigger value="admin">Admin</TabsTrigger>
          </TabsList>

          <TabsContent value="household">
            <form onSubmit={(e) => handleLogin(e, 'household')} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email">Email Address</Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input id="email" name="email" type="email" placeholder="name@example.com" className="pl-10" required />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input id="password" name="password" type="password" className="pl-10" required />
                </div>
              </div>
              <Button type="submit" className="w-full" disabled={loading}>
                {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <User className="mr-2 h-4 w-4" />}
                Login as User
              </Button>
            </form>
          </TabsContent>

          <TabsContent value="worker">
            <form onSubmit={(e) => handleLogin(e, 'worker')} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="worker-name">Full Name</Label>
                <div className="relative">
                  <User className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input id="worker-name" name="worker-name" placeholder="Your Name" className="pl-10" required />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="id-no">Worker ID Number</Label>
                <div className="relative">
                  <IdCard className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input id="id-no" name="id-no" placeholder="MG-XXXXX" className="pl-10" required />
                </div>
              </div>
              <Button type="submit" variant="secondary" className="w-full h-12 text-lg" disabled={loading}>
                {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <HardHat className="mr-2 h-4 w-4" />}
                Enter Work Dashboard
              </Button>
              <p className="text-center text-xs text-muted-foreground">Easy login for field staff</p>
            </form>
          </TabsContent>

          <TabsContent value="admin">
            <form onSubmit={(e) => handleLogin(e, 'admin')} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="admin-email">Admin Email</Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input id="admin-email" name="email" type="email" className="pl-10" required />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="admin-pass">Admin Password</Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input id="admin-pass" name="password" type="password" className="pl-10" required />
                </div>
              </div>
              <Button type="submit" variant="outline" className="w-full" disabled={loading}>
                {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Shield className="mr-2 h-4 w-4" />}
                Login as Administrator
              </Button>
            </form>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}
