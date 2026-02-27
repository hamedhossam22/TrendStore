"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";
import toast from "react-hot-toast";
import { Loader2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
  CardFooter,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const formSchema = z
  .object({
    name: z.string().min(3, "Name must be at least 3 characters."),
    email: z.string().email("Invalid email address."),
    password: z
      .string()
      .nonempty("Password is required.")
      .regex(
        /^(?=.*[A-Z])(?=.*\d).{8,}$/,
        "Password must be at least 8 characters, include one uppercase letter and one number."
      ),
    rePassword: z.string(),
    phone: z.string().min(11, "Invalid phone number."),
  })
  .refine((data) => data.password === data.rePassword, {
    message: "Passwords do not match",
    path: ["rePassword"],
  });

export default function RegisterForm() {
  const router = useRouter();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
  });

  const {
    formState: { isSubmitting },
  } = form;

  async function onSubmit(values: z.infer<typeof formSchema>) {
    try {
      const response = await fetch(
        "https://ecommerce.routemisr.com/api/v1/auth/signup",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(values),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        toast.error(data.message || "Registration failed ❌");
        return;
      }

      toast.success("Account created successfully 🎉");
      router.push("/login");

   } catch {
  toast.error("Server error ❌");
}
  }

  return (
    <Card className="w-full max-w-md bg-white/5 backdrop-blur-xl border border-white/10 shadow-2xl shadow-purple-600/20 text-white">
      <CardHeader className="text-center">
        <CardTitle className="text-2xl font-bold">
          Create Account
        </CardTitle>
        <CardDescription className="text-gray-400">
          Sign up to start shopping
        </CardDescription>
      </CardHeader>

      <CardContent>
        <form
          onSubmit={form.handleSubmit(onSubmit)}
          className="space-y-5"
        >
          {/* Name */}
          <div className="space-y-2">
            <Label>Name</Label>
            <Input
              {...form.register("name")}
              placeholder="Enter your name"
              className="bg-white/10 border-white/20 text-white placeholder:text-gray-400 focus-visible:ring-purple-500"
            />
            <p className="text-sm text-red-400">
              {form.formState.errors.name?.message}
            </p>
          </div>

          {/* Email */}
          <div className="space-y-2">
            <Label>Email</Label>
            <Input
              {...form.register("email")}
              placeholder="Enter your email"
              className="bg-white/10 border-white/20 text-white placeholder:text-gray-400 focus-visible:ring-purple-500"
            />
            <p className="text-sm text-red-400">
              {form.formState.errors.email?.message}
            </p>
          </div>

          {/* Password */}
          <div className="space-y-2">
            <Label>Password</Label>
            <Input
              type="password"
              {...form.register("password")}
              placeholder="Enter password"
              className="bg-white/10 border-white/20 text-white placeholder:text-gray-400 focus-visible:ring-purple-500"
            />
            <p className="text-sm text-red-400">
              {form.formState.errors.password?.message}
            </p>
          </div>

          {/* Confirm Password */}
          <div className="space-y-2">
            <Label>Confirm Password</Label>
            <Input
              type="password"
              {...form.register("rePassword")}
              placeholder="Confirm password"
              className="bg-white/10 border-white/20 text-white placeholder:text-gray-400 focus-visible:ring-purple-500"
            />
            <p className="text-sm text-red-400">
              {form.formState.errors.rePassword?.message}
            </p>
          </div>

          {/* Phone */}
          <div className="space-y-2">
            <Label>Phone</Label>
            <Input
              {...form.register("phone")}
              placeholder="Enter phone number"
              className="bg-white/10 border-white/20 text-white placeholder:text-gray-400 focus-visible:ring-purple-500"
            />
            <p className="text-sm text-red-400">
              {form.formState.errors.phone?.message}
            </p>
          </div>

          <Button
            disabled={isSubmitting}
            className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:scale-105 transition-all duration-300"
          >
            {isSubmitting && (
              <Loader2 className="w-4 h-4 animate-spin mr-2" />
            )}
            {isSubmitting ? "Creating..." : "Register"}
          </Button>
        </form>
      </CardContent>

      <CardFooter className="justify-center text-sm text-gray-400">
        Already have an account?
        <span
          onClick={() => router.push("/login")}
          className="ml-2 text-purple-400 cursor-pointer hover:underline"
        >
          Login
        </span>
      </CardFooter>
    </Card>
  );
}