"use client";

import { useState } from "react";
import { authClient } from "@/lib/auth-client";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function SignInPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loadingEmail, setLoadingEmail] = useState(false);
  const [loadingGoogle, setLoadingGoogle] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleEmailSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoadingEmail(true);
    try {
      const { data, error } = await authClient.signIn.email(
        {
          email,
          password,
          rememberMe: true,
          callbackURL: "/dashboard",
        },
        {
          onRequest: () => {},
          onSuccess: () => {
            window.location.href = "/dashboard";
          },
          onError: (ctx) => {
            setError(ctx.error.message);
          },
        }
      );
      // Optionally inspect data
      // console.log(data);
    } catch (err: any) {
      setError(err.message || "Sign in failed");
    } finally {
      setLoadingEmail(false);
    }
  };

  const handleGoogleSignIn = async () => {
    setError(null);
    setLoadingGoogle(true);
    try {
      await authClient.signIn.social(
        {
          provider: "google",
          // optional extras:
          // prompt: "select_account",
          // accessType: "offline",
          callbackURL: "/dashboard",
        },
        {
          onRequest: () => {},
          onSuccess: () => {
            // For redirect flows, control returns after provider callback
          },
          onError: (ctx) => {
            setError(ctx.error.message);
          },
        }
      );
    } catch (err: any) {
      setError(err.message || "Google sign in failed");
    } finally {
      // In redirect flows this may not run before navigation
      setLoadingGoogle(false);
    }
  };

  return (
    <div className="min-h-screen w-full bg-[radial-gradient(1200px_600px_at_10%_-10%,rgba(59,130,246,0.15),transparent_60%),radial-gradient(1000px_500px_at_90%_0%,rgba(236,72,153,0.12),transparent_60%)] dark:bg-[radial-gradient(1200px_600px_at_10%_-10%,rgba(59,130,246,0.20),transparent_60%),radial-gradient(1000px_500px_at_90%_0%,rgba(236,72,153,0.18),transparent_60%)] bg-background flex items-center justify-center px-4 py-16 selection:bg-primary/20">
      <Card className="w-full max-w-md backdrop-blur-xl bg-background/70 dark:bg-background/60 border border-border/60 shadow-[0_10px_40px_-12px_rgba(0,0,0,0.45)]">
        <CardHeader className="space-y-1">
          <CardTitle className="text-2xl tracking-tight">
            Sign in to account
          </CardTitle>
          <CardDescription>
            Continue with email or sign in using Google
          </CardDescription>
        </CardHeader>

        <CardContent className="grid gap-6">
          <form onSubmit={handleEmailSignIn} className="grid gap-6">
            <div className="grid gap-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="[email protected]"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="bg-muted/40 border-border/70 focus-visible:ring-2 focus-visible:ring-primary/60 focus-visible:ring-offset-0"
                autoComplete="email"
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
                autoComplete="current-password"
              />
            </div>

            {error && (
              <p className="text-sm text-destructive px-1">{error}</p>
            )}

            <Button
              type="submit"
              className="w-full h-10"
              disabled={loadingEmail || loadingGoogle}
            >
              {loadingEmail ? "Signing in..." : "Sign In"}
            </Button>
          </form>

          <div className="relative text-center">
            <span className="text-xs text-muted-foreground bg-background/70 px-2 relative z-10">
              Or
            </span>
            <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-px bg-border" />
          </div>

          <Button
            type="button"
            variant="outline"
            className="w-full h-10 bg-muted/30 hover:bg-muted/50"
            onClick={handleGoogleSignIn}
            disabled={loadingGoogle || loadingEmail}
          >
            {loadingGoogle ? "Redirecting..." : "Continue with Google"}
          </Button>
        </CardContent>

        <CardFooter className="flex-col gap-2">
          <p className="text-xs text-muted-foreground">
            By continuing, you agree to our Terms and Privacy Policy
          </p>
        <Link href="/sign-up" passHref>
            <Button variant="ghost" className="w-full h-10">
                Don't have an account? Sign Up
            </Button>
        </Link>
        </CardFooter>
      </Card>
    </div>
  );
}
