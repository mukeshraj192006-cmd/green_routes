'use client';

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { IdCard, User, Mail, Lock, Loader2, MapPin, HardHat } from "lucide-react";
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

export function LoginForm() {
  const router = useRouter();
  const { toast } = useToast();
  const auth = useAuth();
  const db = useFirestore();
  const { user: currentUser, loading: userLoading } = useUser();
  const [loading, setLoading] = useState(false);
  const [isRegister, setIsRegister] = useState(false);

  useEffect(() => {
    if (!userLoading && currentUser) {
      if (currentUser.role === 'Admin') router.push("/admin/dashboard");
      else if (currentUser.role === 'Worker') router.push("/worker/dashboard");
      else router.push("/user/dashboard");
    }
  }, [currentUser, userLoading, router]);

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
        
        // Ensure role is TitleCase for consistency
        const normalizedRole = role.charAt(0).toUpperCase() + role.slice(1).toLowerCase();

        await setDoc(doc(db, "users", userCredential.user.uid), {
          uid: userCredential.user.uid,
          name,
          email,
          role: normalizedRole,
          address: address || "",
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
          isActive: true
        });

        toast({ title: "Account created successfully!" });
      } else {
        const userCredential = await signInWithEmailAndPassword(auth, email, password);
        const userDoc = await getDoc(doc(db, "users", userCredential.user.uid));
        
        if (userDoc.exists()) {
          const userData = userDoc.data();
          // Check role loosely (case-insensitive) but normalize for the redirect logic
          if (userData.role.toLowerCase() !== role.toLowerCase()) {
            await auth.signOut();
            throw new Error(`This account is registered as a ${userData.role}. Please use the correct tab.`);
          }
        }
        toast({ title: "Logged in successfully" });
      }
      
      router.push(role === 'Admin' ? "/admin/dashboard" : "/user/dashboard");
    } catch (error: any) {
      let errorMessage = error.message;
      if (error.code === 'auth/invalid-credential') errorMessage = "Invalid email or password.";
      if (error.code === 'auth/email-already-in-use') errorMessage = "This email is already registered.";
      if (error.code === 'unavailable') errorMessage = "Database is offline. Please check your internet.";

      toast({
        variant: "destructive",
        title: "Authentication Error",
        description: errorMessage,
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
        throw new Error("Worker ID not found. Please contact your administrator.");
      }

      const workerData = workerDoc.data();
      if (workerData.name.toLowerCase() !== name.toLowerCase()) {
        throw new Error("Name does not match our records for this ID.");
      }

      if (typeof window !== 'undefined') {
        localStorage.setItem('worker_session', JSON.stringify({
          uid: workerDoc.id,
          name: workerData.name,
          workerIdNumber: workerData.workerIdNumber,
          role: 'Worker'
        }));
      }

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

  if (userLoading) return null;

  return (
    <Card className="z-10 mt-8 w-full max-w-md shadow-2xl bg-background/95 backdrop-blur">
      <CardHeader className="text-center">
        <CardTitle className="font-headline text-3xl">GreenRoutes</CardTitle>
        <CardDescription>
          {isRegister ? "Join the green revolution" : "Secure access for a cleaner city"}
        </CardDescription>
      </CardHeader>
      <CardContent>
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
                    <Input id="household-name" name="name" placeholder="John Doe" className="pl-10" required />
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
              <Button type="submit" className="w-full h-11" disabled={loading}>
                {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <User className="mr-2 h-4 w-4" />}
                {isRegister ? "Create Account" : "Login"}
              </Button>
              <button
                type="button"
                onClick={() => setIsRegister(!isRegister)}
                className="w-full text-center text-sm text-primary hover:underline"
              >
                {isRegister ? "Already have an account? Login" : "Don't have an account? Register"}
              </button>
            </form>
          </TabsContent>

          <TabsContent value="admin">
            <form onSubmit={(e) => handleAuth(e, 'Admin')} className="space-y-4">
              {isRegister && (
                <div className="space-y-2">
                  <Label htmlFor="admin-name">Admin Name</Label>
                  <div className="relative">
                    <User className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input id="admin-name" name="name" placeholder="Admin Name" className="pl-10" required />
                  </div>
                </div>
              )}
              <div className="space-y-2">
                <Label htmlFor="admin-email">Email Address</Label>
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
              <Button type="submit" className="w-full h-11" disabled={loading}>
                {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <User className="mr-2 h-4 w-4" />}
                {isRegister ? "Register Admin" : "Admin Login"}
              </Button>
              <button
                type="button"
                onClick={() => setIsRegister(!isRegister)}
                className="w-full text-center text-sm text-primary hover:underline"
              >
                {isRegister ? "Already have an account? Login" : "Don't have an admin account? Register"}
              </button>
            </form>
          </TabsContent>

          <TabsContent value="worker">
            <form onSubmit={handleWorkerLogin} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="worker-name-login">Full Name</Label>
                <div className="relative">
                  <User className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input id="worker-name-login" name="name" placeholder="Enter your full name" className="pl-10" required />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="id-no">Worker ID Number</Label>
                <div className="relative">
                  <IdCard className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input id="id-no" name="id-no" placeholder="MG-XXXX" className="pl-10" required />
                </div>
              </div>
              <Button type="submit" variant="secondary" className="w-full h-12 text-lg font-bold" disabled={loading}>
                {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <HardHat className="mr-2 h-4 w-4" />}
                ENTER DASHBOARD
              </Button>
              <p className="text-center text-xs text-muted-foreground">Internal access for collection staff only</p>
            </form>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}