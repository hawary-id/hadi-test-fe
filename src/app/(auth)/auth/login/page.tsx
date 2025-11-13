"use client";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import GoogleCaptcha from "@/components/ui/shared/GoogleRecaptcha";
import { useLogin } from "@/features/auth/hooks";
import { loginSchema } from "@/features/auth/schema";
import { LoginInput } from "@/features/auth/types";
import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import z from "zod";

export default function RegisterPage() {
  const params = useSearchParams();
  const message = params.get("message");
  const [captchaToken, setCaptchaToken] = useState<string | null>(null);

  useEffect(() => {
    if (message === "unauthorized") {
      toast.error("Anda harus login terlebih dahulu");
    }
  }, [message]);

  const form = useForm<z.infer<typeof loginSchema>>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      username: "",
      password: "",
    },
  });

  const loginMutation = useLogin();

  function onSubmit(values: LoginInput) {
    loginMutation.mutate(values);
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)}>
        <Card className="w-full md:w-lg">
          <CardHeader>
            <CardTitle>LOGIN</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <FormField
              control={form.control}
              name="username"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Username</FormLabel>
                  <FormControl className="w-full">
                    <Input
                      className="w-full"
                      placeholder="Enter username"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="password"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Password</FormLabel>
                  <FormControl className="w-full">
                    <Input
                      className="w-full"
                      type="password"
                      placeholder="Enter password"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <GoogleCaptcha onChange={(token) => setCaptchaToken(token)} />
          </CardContent>
          <CardFooter className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
            <Button
              type="submit"
              className="w-full"
              disabled={loginMutation.isPending || !captchaToken}
            >
              {loginMutation.isPending ? "Submitting..." : "Login"}
            </Button>

            <Button variant="outline" className="w-full" asChild>
              <Link href="/auth/register">Register</Link>
            </Button>
          </CardFooter>
        </Card>
      </form>
    </Form>
  );
}
