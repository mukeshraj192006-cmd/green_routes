'use client';

import { useState } from "react";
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
import { useAuth, useFirestore } from "@/firebase";
import { doc, getDoc, setDoc } from "firebase/firestore";

export function LoginForm() {
  const router = useRouter();
  const { toast } = useToast();
  const auth = useAuth();
  const db = useFirestore();
  const [loading, setLoading] = useState(false);
  const [isRegister, setIsRegister] = useState(false);

  const handleAuth = async (e: React.FormEvent, role: string) => {
    e.preventDefault();
    setLoading(true);

    const formData = new FormData(e.currentTarget as HTMLFormElement);
    const email = (formData.get("email") as string)?.trim();
    const password = formData.get("password") as string;
    const name = (formData.get("name") as string)?.trim();
    const address = (formData.get("address") as string)?.trim();
    const idNo = (formData.get("id-no") as string)?.trim();

    try {
      if (role === 'worker') {
        // Direct document lookup for workers using the standardized ID format
        const workerRef = doc(db, "users", `worker_${idNo}`);
        const workerDoc = await getDoc(workerRef);

        if (!workerDoc.exists()) {
          throw new Error("Worker ID not found. Please ensure the Admin has registered you.");
        }

        const workerData = workerDoc.data();
        
        // Basic check to ensure the name provided matches the registered name
        if (workerData.name.toLowerCase() !== name.toLowerCase()) {
          throw new Error("The name provided does not match our records for this ID.");
        }

        // Store session for workers
        if (typeof window !== 'undefined') {
          localStorage.setItem('worker_session', JSON.stringify({
            uid: workerDoc.id,
            name: workerData.name,
            workerIdNumber: workerData.workerIdNumber,
            role: 'worker'
          }));
        }

        toast({ title: "Namaste, " + workerData.name });
        router.push("/worker/dashboard");
        return;
      }

      if (isRegister) {
        const userCredential = await createUserWithEmailAndPassword(auth, email, password);
        await updateProfile(userCredential.user, { displayName: name });
        
        await setDoc(doc(db, "users", userCredential.user.uid), {
          uid: userCredential.user.uid,
          name,
          email,
          role,
          address: address || "",
          createdAt: new Date().toISOString(),
        });

        toast({ title: "Account created successfully!" });
      } else {
        const userCredential = await signInWithEmailAndPassword(auth, email, password);
        const userDoc = await getDoc(doc(db, "users", userCredential.user.uid));
        
        if (userDoc.exists()) {
          const userData = userDoc.data();
          if (userData.role !== role) {
            throw new Error(`Invalid access. This account is registered as a ${userData.role}.`);
          }
        }
        toast({ title: "Logged in successfully" });
      }

      router.push(role === 'admin' ? "/admin/dashboard" : "/user/dashboard");
    } catch (error: any) {
      console.error("Auth Error:", error);
      let errorMessage = error.message;
      
      // Map common Firebase errors to user-friendly messages
      if (error.code === 'auth/invalid-credential') errorMessage = "Invalid email or password.";
      if (error.code === 'auth/email-already-in-use') errorMessage = "This email is already registered.";
      if (error.code === 'permission-denied') errorMessage = "Database access denied. Please try again.";

      toast({
        variant: "destructive",
        title: "Authentication Error",
        description: errorMessage,
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="z-10 mt-8 w-full max-w-md shadow-2xl bg-background/95 backdrop-blur">
      <CardHeader className="text-center">
        <CardTitle className="font-headline text-3xl">GreenRoutes</CardTitle>
        <CardDescription>
          {isRegister ? "Create your account" : "Secure access for a cleaner Madurai"}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="household" className="w-full">
          <TabsList className="grid w-full grid-cols-3 mb-6">
            <TabsTrigger value="household">User</TabsTrigger>
            <TabsTrigger value="worker">Worker</TabsTrigger>
            <TabsTrigger value="admin">Admin</TabsTrigger>
          </TabsList>

          {(['household', 'admin'] as const).map((role) => (
            <TabsContent key={role} value={role}>
              <form onSubmit={(e) => handleAuth(e, role)} className="space-y-4">
                {isRegister && (
                  <div className="space-y-2">
                    <Label htmlFor={`${role}-name`}>Full Name</Label>
                    <div className="relative">
                      <User className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                      <Input id={`${role}-name`} name="name" placeholder="John Doe" className="pl-10" required />
                    </div>
                  </div>
                )}
                <div className="space-y-2">
                  <Label htmlFor={`${role}-email`}>Email Address</Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input id={`${role}-email`} name="email" type="email" placeholder="name@example.com" className="pl-10" required />
                  </div>
                </div>
                {isRegister && role === 'household' && (
                  <div className="space-y-2">
                    <Label htmlFor={`${role}-address`}>Street Address</Label>
                    <div className="relative">
                      <MapPin className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                      <Input id={`${role}-address`} name="address" placeholder="123 Anna Nagar" className="pl-10" required />
                    </div>
                  </div>
                )}
                <div className="space-y-2">
                  <Label htmlFor={`${role}-password`}>Password</Label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input id={`${role}-password`} name="password" type="password" className="pl-10" required />
                  </div>
                </div>
                <Button type="submit" className="w-full" disabled={loading}>
                  {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <User className="mr-2 h-4 w-4" />}
                  {isRegister ? "Register" : "Login"} as {role === 'admin' ? "Admin" : "User"}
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
          ))}

          <TabsContent value="worker">
            <form onSubmit={(e) => handleAuth(e, 'worker')} className="space-y-4">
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
                  <Input id="id-no" name="id-no" placeholder="MG-XXXXX" className="pl-10" required />
                </div>
              </div>
              <Button type="submit" variant="secondary" className="w-full h-12 text-lg" disabled={loading}>
                {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <HardHat className="mr-2 h-4 w-4" />}
                Enter Work Dashboard
              </Button>
              <p className="text-center text-xs text-muted-foreground">Internal access for collection staff</p>
            </form>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}
