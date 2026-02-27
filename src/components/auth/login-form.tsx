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

export function LoginForm() {
  const router = useRouter();
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent, role: string) => {
    e.preventDefault();
    setLoading(true);
    
    // Simulate authentication logic
    // In a real app, this would use Firebase Auth
    setTimeout(() => {
      setLoading(false);
      if (role === 'worker') {
        router.push("/worker/dashboard");
      } else if (role === 'admin') {
        router.push("/admin/dashboard");
      } else {
        router.push("/user/dashboard");
      }
      toast({
        title: "Logged in successfully",
        description: `Welcome back to GreenRoutes!`,
      });
    }, 1000);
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
                  <Input id="email" type="email" placeholder="name@example.com" className="pl-10" required />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input id="password" type="password" className="pl-10" required />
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
                  <Input id="worker-name" placeholder="Your Name" className="pl-10" required />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="id-no">Worker ID Number</Label>
                <div className="relative">
                  <IdCard className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input id="id-no" placeholder="MG-XXXXX" className="pl-10" required />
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
                  <Input id="admin-email" type="email" className="pl-10" required />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="admin-pass">Admin Password</Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input id="admin-pass" type="password" className="pl-10" required />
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
