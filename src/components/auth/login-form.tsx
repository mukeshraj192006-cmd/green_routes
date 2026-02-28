'use client';

import { useState } from "react";
import { useRouter } from "next/navigation";
import { IdCard, User, Mail, Lock, Loader2, MapPin, HardHat, LogOut, ChevronRight, ShieldCheck } from "lucide-react";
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
import { signInWithEmailAndPassword, createUserWithEmailAndPassword, updateProfile } from "firebase/auth";
import { useAuth, useFirestore, useUser } from "@/firebase";
import { doc, getDoc, setDoc } from "firebase/firestore";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

export function LoginForm() {
  const router = useRouter();
  const { toast } = useToast();
  const auth = useAuth();
  const db = useFirestore();
  const { user: currentUser, loading: userLoading, logout } = useUser();
  const [loading, setLoading] = useState(false);
  const [isRegister, setIsRegister] = useState(false);

  const handleAuth = async (e: React.FormEvent, role: 'Household' | 'Admin') => {
    e.preventDefault();
    setLoading(true);

    const formData = new FormData(e.currentTarget as HTMLFormElement);
    const email = (formData.get("email") as string)?.trim();
    const password = formData.get("password") as string;
    const name = (formData.get("name") as string)?.trim();
    const address = (formData.get("address") as string)?.trim();

    try {
      if (isRegister) {
        const userCredential = await createUserWithEmailAndPassword(auth, email, password);
        await updateProfile(userCredential.user, { displayName: name });
        
        await setDoc(doc(db, "users", userCredential.user.uid), {
          uid: userCredential.user.uid,
          name,
          email,
          role: role,
          address: address || "",
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
          isActive: true
        });

        toast({ title: "Account created successfully!" });
        router.push(role === 'Admin' ? "/admin/dashboard" : "/user/dashboard");
      } else {
        await signInWithEmailAndPassword(auth, email, password);
        toast({ title: "Logged in successfully" });
      }
    } catch (error: any) {
      toast({
        variant: "destructive",
        title: "Authentication Error",
        description: error.message,
      });
    } finally {
      setLoading(false);
    }
  };

  const handleWorkerLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const formData = new FormData(e.currentTarget as HTMLFormElement);
    const name = (formData.get("name") as string)?.trim();
    const idNo = (formData.get("id-no") as string)?.trim();

    try {
      const workerRef = doc(db, "users", `worker_${idNo}`);
      const workerDoc = await getDoc(workerRef);

      if (!workerDoc.exists()) {
        throw new Error("Worker ID not found. Please contact admin.");
      }

      const workerData = workerDoc.data();
      if (workerData.name.toLowerCase() !== name.toLowerCase()) {
        throw new Error("Name does not match ID records.");
      }

      localStorage.setItem('worker_session', JSON.stringify({
        uid: workerDoc.id,
        name: workerData.name,
        workerIdNumber: workerData.workerIdNumber,
        role: 'Worker'
      }));

      toast({ title: "Namaste, " + workerData.name });
      router.push("/worker/dashboard");
    } catch (error: any) {
      toast({
        variant: "destructive",
        title: "Worker Login Error",
        description: error.message,
      });
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    setLoading(true);
    await logout();
    toast({ title: "Signed out successfully" });
    setLoading(false);
  };

  if (userLoading) {
    return (
      <Card className="z-10 mt-8 w-full max-w-md shadow-2xl bg-background/95 backdrop-blur flex items-center justify-center p-12 border-t-4 border-primary">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </Card>
    );
  }

  return (
    <Card className="z-10 mt-8 w-full max-w-md shadow-2xl bg-background/95 backdrop-blur border-t-4 border-primary">
      <CardHeader className="text-center">
        <CardTitle className="font-headline text-3xl">GreenRoutes</CardTitle>
        <CardDescription>
          {isRegister ? "Join the green revolution" : "Secure access for a cleaner city"}
        </CardDescription>
      </CardHeader>
      <CardContent>
        {currentUser && (
          <div className="mb-6 space-y-4">
            <Alert className="bg-primary/5 border-primary/20">
              <ShieldCheck className="h-4 w-4 text-primary" />
              <AlertTitle className="font-bold text-primary">Active Session Detected</AlertTitle>
              <AlertDescription className="mt-2">
                <p className="text-sm text-muted-foreground">You are currently signed in as:</p>
                <div className="mt-2 p-3 bg-background rounded-md border shadow-sm font-semibold flex items-center justify-between">
                  <span className="truncate mr-2">{currentUser.displayName || currentUser.email}</span>
                  <span className="text-xs px-2 py-0.5 bg-primary/10 text-primary rounded-full shrink-0">{currentUser.role}</span>
                </div>
              </AlertDescription>
            </Alert>
            <div className="grid grid-cols-1 gap-3">
              <Button 
                className="w-full h-11 font-bold shadow-md"
                onClick={() => {
                  if (currentUser.role === 'Admin') router.push("/admin/dashboard");
                  else if (currentUser.role === 'Worker') router.push("/worker/dashboard");
                  else router.push("/user/dashboard");
                }}
              >
                Continue to Dashboard <ChevronRight className="ml-1 h-4 w-4" />
              </Button>
              <Button 
                variant="outline"
                className="w-full text-destructive border-destructive/20 hover:bg-destructive/10 h-11"
                onClick={handleLogout}
                disabled={loading}
              >
                {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <LogOut className="mr-2 h-4 w-4" />}
                Sign Out to Switch Account
              </Button>
            </div>
            <div className="relative my-6">
              <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t" />
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-background px-2 text-muted-foreground">Or</span>
              </div>
            </div>
          </div>
        )}

        {!currentUser && (
          <Tabs defaultValue="household" className="w-full">
            <TabsList className="grid w-full grid-cols-3 mb-6">
              <TabsTrigger value="household">User</TabsTrigger>
              <TabsTrigger value="worker">Worker</TabsTrigger>
              <TabsTrigger value="admin">Admin</TabsTrigger>
            </TabsList>

            <TabsContent value="household">
              <form onSubmit={(e) => handleAuth(e, 'Household')} className="space-y-4">
                {isRegister && (
                  <div className="space-y-2">
                    <Label htmlFor="household-name">Full Name</Label>
                    <div className="relative">
                      <User className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                      <Input id="household-name" name="name" placeholder="Ajith Kumar" className="pl-10" required />
                    </div>
                  </div>
                )}
                <div className="space-y-2">
                  <Label htmlFor="household-email">Email Address</Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input id="household-email" name="email" type="email" placeholder="name@example.com" className="pl-10" required />
                  </div>
                </div>
                {isRegister && (
                  <div className="space-y-2">
                    <Label htmlFor="household-address">Street Address</Label>
                    <div className="relative">
                      <MapPin className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                      <Input id="household-address" name="address" placeholder="123 Anna Nagar" className="pl-10" required />
                    </div>
                  </div>
                )}
                <div className="space-y-2">
                  <Label htmlFor="household-password">Password</Label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input id="household-password" name="password" type="password" className="pl-10" required />
                  </div>
                </div>
                <Button type="submit" className="w-full h-11 shadow-sm" disabled={loading}>
                  {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <User className="mr-2 h-4 w-4" />}
                  {isRegister ? "Create Account" : "Login"}
                </Button>
                <button
                  type="button"
                  onClick={() => setIsRegister(!isRegister)}
                  className="w-full text-center text-sm text-primary hover:underline font-medium"
                >
                  {isRegister ? "Already have an account? Login" : "Don't have an account? Register"}
                </button>
              </form>
            </TabsContent>

            <TabsContent value="admin">
              <form onSubmit={(e) => handleAuth(e, 'Admin')} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="admin-email">Admin Email</Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input id="admin-email" name="email" type="email" placeholder="admin@greenroutes.com" className="pl-10" required />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="admin-password">Password</Label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input id="admin-password" name="password" type="password" className="pl-10" required />
                  </div>
                </div>
                <Button type="submit" className="w-full h-11 shadow-sm" disabled={loading}>
                  {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <User className="mr-2 h-4 w-4" />}
                  Admin Login
                </Button>
              </form>
            </TabsContent>

            <TabsContent value="worker">
              <form onSubmit={handleWorkerLogin} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="worker-name-login">Worker Name</Label>
                  <div className="relative">
                    <User className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input id="worker-name-login" name="name" placeholder="Enter your full name" className="pl-10" required />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="id-no">Worker ID</Label>
                  <div className="relative">
                    <IdCard className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input id="id-no" name="id-no" placeholder="MG-XXXX" className="pl-10" required />
                  </div>
                </div>
                <Button type="submit" variant="secondary" className="w-full h-12 text-lg font-bold shadow-md" disabled={loading}>
                  {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <HardHat className="mr-2 h-4 w-4" />}
                  ENTER DASHBOARD
                </Button>
              </form>
            </TabsContent>
          </Tabs>
        )}
      </CardContent>
    </Card>
  );
}