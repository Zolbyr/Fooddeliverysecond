"use client";

import * as React from "react";
import { z } from "zod";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/app/components/ui/button";
import { Input } from "@/app/components/ui/input";
import {
  Form,
  FormField,
  FormItem,
  FormControl,
  FormLabel,
  FormMessage,
} from "@/app/components/ui/form";
import { ArrowLeftIcon } from "lucide-react";
import { useState } from "react";
import { Label } from "@/app/components/ui/label";
import { Checkbox } from "@/app/components/ui/checkbox";

const formSchema = z
  .object({
    Password: z.string().min(6, "Password must be at least 6 characters"),
    ConfirmPassword: z.string(),
  })
  .refine((data) => data.Password === data.ConfirmPassword, {
    message: "Passwords do not match",
    path: ["ConfirmPassword"],
  });

type FormSchemaType = z.infer<typeof formSchema>;

export default function Signup() {
  const form = useForm<FormSchemaType>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      Password: "",
      ConfirmPassword: "",
    },
  });

  const router = useRouter();

  const handleSubmit = (values: FormSchemaType) => {
    console.log({ values });
  };

  const [visible, setVisible] = useState(false);

  return (
    <div className="h-screen w-screen bg-white flex justify-center items-center gap-10">
      <div className="w-[416px] flex flex-col gap-4">
        <Button variant="outline" size="icon" onClick={() => router.back()}>
          <ArrowLeftIcon />
        </Button>

        <h1 className="text-black font-bold text-2xl">Create your account</h1>
        <p>Sign up to explore your favorite dishes.</p>

        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(handleSubmit)}
            className="space-y-4"
          >
            <FormField
              control={form.control}
              name="ConfirmPassword"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Confirm Password</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="Confirm your password"
                      type={visible ? "text" : "password"}
                      id="password"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="Password"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Password</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="Password"
                      type={visible ? "text" : "password"}
                      id="password"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <div className="flex items-center space-x-2 ">
              <Checkbox onClick={() => setVisible(!visible)} />
              <Label htmlFor="password">Show password</Label>
            </div>

            <Button
              type="submit"
              className="w-full bg-gray-300 hover:bg-gray-500"
            >
              Let's Go
            </Button>
          </form>
        </Form>

        <div className="flex justify-center  items-center gap-2">
          <p>Already have an account?</p>
          <Button variant="link" onClick={() => router.push("/Login")}>
            Login
          </Button>
        </div>
      </div>

      <img
        src="/loginpic.png"
        alt="loginmenu"
        className="rounded-xl h-250 w-360"
      />
    </div>
  );
}
