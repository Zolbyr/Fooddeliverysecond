"use client";

import * as React from "react";
import { z } from "zod";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Form,
  FormField,
  FormItem,
  FormControl,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { ArrowLeftIcon } from "lucide-react";

const formSchema = z.object({
  MyEmail: z
    .string()
    .email("Invalid email. Use a format like example@email.com"),
});

type FormSchemaType = z.infer<typeof formSchema>;

export default function Home() {
  const router = useRouter();

  const form = useForm<FormSchemaType>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      MyEmail: "",
    },
  });

  const handleSubmit = (values: FormSchemaType) => {
    console.log(values);
    router.push("/Signup");
  };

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
              name="MyEmail"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Enter your email</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="Enter your email address"
                      type="email"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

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
            Log in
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
