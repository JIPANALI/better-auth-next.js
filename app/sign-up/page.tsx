"use client";
import { useState } from "react";
import { authClient } from "@/lib/auth-client";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function SignUpPage() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [name, setName] = useState("");
    const [error, setError] = useState<string | null>(null);

    const handleSignUp = async (e: React.FormEvent) => {
        e.preventDefault();
        setError(null);
        try {
            const { data, error } = await authClient.signUp.email(
                {
                    email,
                    password,
                    name,
                    callbackURL: "/dashboard",
                },
                {
                    onRequest: () => {},
                    onSuccess: () => {
                        // You can redirect here if needed
                        window.location.href = "/dashboard";// if you need after sign up then it will redirect to dashboard page without gain in signin page going.
                        window.location.href = "/sign-in";//if you need after sign up then it will redirect to signin page  again in signin page then it will redirect to "/dashboard".
                    },
                    onError: (ctx) => {
                        setError(ctx.error.message);
                    },
                }
            );

            console.log(data,"data")
        } catch (err: any) {
            setError(err.message || "Sign up failed");
        }
    };



    return (
        <div className="min-h-screen w-full bg-[radial-gradient(1200px_600px_at_10%_-10%,rgba(59,130,246,0.15),transparent_60%),radial-gradient(1000px_500px_at_90%_0%,rgba(236,72,153,0.12),transparent_60%)] dark:bg-[radial-gradient(1200px_600px_at_10%_-10%,rgba(59,130,246,0.20),transparent_60%),radial-gradient(1000px_500px_at_90%_0%,rgba(236,72,153,0.18),transparent_60%)] bg-background flex items-center justify-center px-4 py-16 selection:bg-primary/20">
      <Card className="w-full max-w-md backdrop-blur-xl bg-background/70 dark:bg-background/60 border border-border/60 shadow-[0_10px_40px_-12px_rgba(0,0,0,0.45)]">
        <CardHeader className="space-y-1">
          <CardTitle className="text-2xl tracking-tight">
            Create an account
          </CardTitle>
          <CardDescription>
            Start building with an elegant, accessible dark theme
          </CardDescription>
        </CardHeader>

        <CardContent>
          <form onSubmit={handleSignUp} className="grid gap-6">
            <div className="grid gap-2">
              <Label htmlFor="name">Name</Label>
              <Input
                id="name"
                type="text"
                placeholder="Jane Doe"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                className="bg-muted/40 border-border/70 focus-visible:ring-2 focus-visible:ring-primary/60 focus-visible:ring-offset-0"
              />
            </div>

            <div className="grid gap-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="[email protected]"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="bg-muted/40 border-border/70 focus-visible:ring-2 focus-visible:ring-primary/60 focus-visible:ring-offset-0"
              />
            </div>

            <div className="grid gap-2">
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="bg-muted/40 border-border/70 focus-visible:ring-2 focus-visible:ring-primary/60 focus-visible:ring-offset-0"
              />
            </div>

            {error && (
              <p className="text-sm text-destructive px-1">
                {error}
              </p>
            )}

            <Button type="submit" className="w-full h-10">
              Sign Up
            </Button>
          </form>
        </CardContent>

        <CardFooter className="flex-col gap-2">
          <p className="text-xs text-muted-foreground">
            By signing up, you agree to our Terms and Privacy Policy
          </p>
            <Link href="/sign-in" passHref>
                      <Button variant="ghost" className="w-full h-10">
                          Don't have an account? Sign In
                      </Button>
                  </Link>
        </CardFooter>
      </Card>
    </div>
    );
}