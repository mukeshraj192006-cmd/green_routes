"use client";

import { useRouter } from "next/navigation";
import { HardHat, Shield, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ThemeToggle } from "../theme-toggle";

export function LoginForm() {
  const router = useRouter();

  return (
    <Card className="z-10 mt-8 w-full max-w-sm">
      <CardHeader className="text-center">
        <CardTitle className="font-headline text-2xl">Welcome Back!</CardTitle>
        <CardDescription>Select your role to continue</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <Button
            className="w-full"
            onClick={() => router.push("/user/dashboard")}
          >
            <User className="mr-2 h-4 w-4" />
            Login as Household User
          </Button>
          <Button
            variant="secondary"
            className="w-full"
            onClick={() => router.push("/worker/dashboard")}
          >
            <HardHat className="mr-2 h-4 w-4" />
            Login as Garbage Collector
          </Button>
          <Button
            variant="outline"
            className="w-full"
            onClick={() => router.push("/admin/dashboard")}
          >
            <Shield className="mr-2 h-4 w-4" />
            Login as Admin
          </Button>
        </div>
        <div className="mt-6 flex justify-center">
            <ThemeToggle />
        </div>
      </CardContent>
    </Card>
  );
}
