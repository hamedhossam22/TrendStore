"use client"

import * as React from "react"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import * as z from "zod"
import toast from "react-hot-toast"
import { signIn } from "next-auth/react"
import { useRouter } from "next/navigation"
import { Loader2 } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useSearchParams } from "next/navigation";
const formSchema = z.object({
  email: z
    .string()
    .nonempty("Email is required.")
    .email("Please enter a valid email address."),
  password: z
    .string()
    .nonempty("Password is required.")
    .regex(
      /^(?=.*[A-Z])(?=.*\d).{8,}$/,
      "Password must be at least 8 characters long and include at least one uppercase letter and one number."
    ),
})

export default function LoginForm() {
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  })

  const {
    formState: { isSubmitting },
  } = form

 const router = useRouter();
const searchParams = useSearchParams();
const redirectURL = searchParams.get("url");

async function onSubmit(data: z.infer<typeof formSchema>) {
  const response = await signIn("credentials", {
    email: data.email,
    password: data.password,
    redirect: false,
  });

  if (response?.error) {
    toast.error("Invalid email or password ❌");
  } else {
    toast.success("Login successful 🎉");
    router.push(redirectURL || "/products");
  }
}

  return (
    <Card
      className="w-full sm:max-w-md 
      bg-white/5 backdrop-blur-xl 
      border border-white/10 
      shadow-2xl shadow-purple-600/10 
      text-white"
    >
      <CardHeader className="text-center">
        <CardTitle className="text-2xl font-bold tracking-wide">
          Welcome
        </CardTitle>
        <CardDescription className="text-gray-400">
          Login to continue shopping
        </CardDescription>
      </CardHeader>

      <CardContent>
        <form
          id="login-form"
          onSubmit={form.handleSubmit(onSubmit)}
          className="space-y-5"
        >
          {/* Email */}
          <div className="space-y-2">
            <Label htmlFor="email" className="text-gray-300">
              Email
            </Label>
            <Input
              id="email"
              type="email"
              {...form.register("email")}
              placeholder="Enter your email"
              className="bg-white/10 border-white/20 text-white placeholder:text-gray-400 focus-visible:ring-purple-500"
            />
            {form.formState.errors.email && (
              <p className="text-sm text-red-400">
                {form.formState.errors.email.message}
              </p>
            )}
          </div>

          {/* Password */}
          <div className="space-y-2">
            <Label htmlFor="password" className="text-gray-300">
              Password
            </Label>
            <Input
              id="password"
              type="password"
              {...form.register("password")}
              placeholder="Enter your password"
              className="bg-white/10 border-white/20 text-white placeholder:text-gray-400 focus-visible:ring-purple-500"
            />
            {form.formState.errors.password && (
              <p className="text-sm text-red-400">
                {form.formState.errors.password.message}
              </p>
            )}
          </div>
        </form>
      </CardContent>

      <CardFooter className="flex justify-between gap-3">
        <Button
          type="button"
          variant="outline"
          onClick={() => form.reset()}
          className="border-white/20 text-black hover:bg-black hover:text-white transition-all duration-300"
        >
          Reset
        </Button>

        <Button
          type="submit"
          form="login-form"
          disabled={isSubmitting}
          className="bg-gradient-to-r from-purple-600 to-pink-600 
          transition-all duration-300 flex items-center gap-2 
          disabled:opacity-70 disabled:cursor-not-allowed"
        >
          {isSubmitting && <Loader2 className="w-4 h-4 animate-spin" />}
          {isSubmitting ? "Logging in..." : "Login"}
        </Button>
      </CardFooter>
    </Card>
  )
}




















