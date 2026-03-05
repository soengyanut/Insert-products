"use client";
import { cn } from "../utils";
import { Button } from "./button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "./card";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "./field";
import { Input } from "./input";
import * as z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
// 1. define login validation
const loginRules = z.object({
  email: z.string().email("Please enter a valid email address"),
  password: z
    .string()
    .min(8, "Password must be at least 8 characters long")
    .regex(/[a-z]/, "Password must contain at least 1 lowercase letter")
    .regex(/[A-Z]/, "Password must contain at least 1 uppercase letter")
    .regex(/[0-9]/, "Password must contain at least 1 number")
    .regex(
      /[^a-zA-Z0-9\s]/,
      "Password must contain at least 1 special character",
    ),
});

export function LoginForm({
  className,
  ...props
}: React.ComponentProps<"div">) {
  // 2. set up form with loginRule and real-time validation
  const form = useForm<z.infer<typeof loginRules>>({
    resolver: zodResolver(loginRules),
    defaultValues: {
      email: "",
      password: "",
    },
    mode: "onChange", // <-- this enables validation while typing
  });

  function onLoginSubmit(data: z.infer<typeof loginRules>) {
    console.log("Login data: ", data);
  }

  return (
    <div className={cn("flex flex-col gap-6", className)} {...props}>
      <Card>
        <CardHeader>
          <CardTitle>Login to your account</CardTitle>
          <CardDescription>
            Enter your email below to login to your account
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={form.handleSubmit(onLoginSubmit)}>
            <FieldGroup>
              {/* Email Field */}
              <Controller
                name="email"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field>
                    <FieldLabel htmlFor="email">Email</FieldLabel>
                    <Input
                      {...field}
                      id="email"
                      type="email"
                      placeholder="m@example.com"
                      className={cn(fieldState.invalid)}
                    />
                    {fieldState.invalid && (
                      <p className="text-red-600 text-sm mt-1">
                        {fieldState.error?.message}
                      </p>
                    )}
                  </Field>
                )}
              />

              {/* Password Field */}
              <Controller
                name="password"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field>
                    <div className="flex items-center">
                      <FieldLabel htmlFor="password">Password</FieldLabel>
                      <a
                        href="#"
                        className="ml-auto inline-block text-sm underline-offset-4 hover:underline"
                      >
                        Forgot your password?
                      </a>
                    </div>
                    <Input
                      {...field}
                      id="password"
                      type="password"
                      className={cn(fieldState.invalid)}
                    />
                    {fieldState.invalid && (
                      <p className="text-red-600 text-sm mt-1">
                        {fieldState.error?.message}
                      </p>
                    )}
                  </Field>
                )}
              />

              {/* Buttons */}
              <Button type="submit">Login</Button>
              <Button variant="outline" type="button">
                Login with Google
              </Button>

              <FieldDescription className="text-center">
                Don&apos;t have an account? <a href="#">Sign up</a>
              </FieldDescription>
            </FieldGroup>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
