"use client";

import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { signIn, useSession } from "next-auth/react";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function SignIn() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const params = useSearchParams();
  const callbackUrl = params.get("callbackUrl") ?? "/dashboard";

  useEffect(() => {
    if (status === "authenticated") {
      router.replace(callbackUrl);
    }
  }, [status, callbackUrl, router]);

  const [form, setForm] = useState({ email: "", password: "" });
  const [err, setErr] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const onChange = (e: React.ChangeEvent<HTMLInputElement>) =>
      setForm((s) => ({ ...s, [e.target.name]: e.target.value }));

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErr(null);
    setLoading(true);
    try {
      const res = await signIn("credentials", {
        email: form.email.trim(),
        password: form.password,
        redirect: false,
      });

      if (res?.error) {
        setErr("Wrong email or password");
        return;
      }

      router.push(callbackUrl);
    } catch {
      setErr("Try again. Error occurred.");
    } finally {
      setLoading(false);
    }
  };

  if (status === "authenticated") return null;

  return (
      <div className="min-h-screen flex items-center justify-center">
        <Card className="w-full max-w-sm">
          <CardHeader>
            <CardTitle>Login to your account</CardTitle>
            <CardDescription>
              Enter your email below to login to your account
            </CardDescription>
            <div className="mt-2">
              <Link href="/auth/signup">
                <Button variant="link" className="px-0">Sign Up</Button>
              </Link>
            </div>
          </CardHeader>


          <form onSubmit={onSubmit}>
            <CardContent>
              <div className="flex flex-col gap-6">
                <div className="grid gap-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                      id="email"
                      name="email"
                      type="email"
                      placeholder="m@example.com"
                      required
                      value={form.email}
                      onChange={onChange}
                  />
                </div>

                <div className="grid gap-2">
                  <div className="flex items-center">
                    <Label htmlFor="password">Password</Label>
                    <a
                        href="#"
                        className="ml-auto inline-block text-sm underline-offset-4 hover:underline"
                    >
                      Forgot your password?
                    </a>
                  </div>
                  <Input
                      id="password"
                      name="password"
                      type="password"
                      required
                      value={form.password}
                      onChange={onChange}
                  />
                </div>

                {err && <p className="text-sm text-red-600">{err}</p>}
              </div>
            </CardContent>

            <CardFooter className="flex-col gap-2">
              <Button type="submit" className="w-full" disabled={loading}>
                {loading ? "Signing in..." : "Login"}
              </Button>
            </CardFooter>
          </form>

          <CardFooter className="flex-col gap-2 pt-0">
            <Button
                variant="outline"
                className="w-full"
                onClick={() => signIn("github", { callbackUrl })}
            >
              Login with Github
            </Button>
            <Button
                variant="outline"
                className="w-full"
                onClick={() => signIn("google", { callbackUrl })}
            >
              Login with Google
            </Button>
          </CardFooter>
        </Card>
      </div>
  );
}
