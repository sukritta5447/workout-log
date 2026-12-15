"use client";

import { useState} from "react";
import { useForm } from "react-hook-form";
import Button from "@/components/ui/button";

export default function RegisterForm() {
  const [isLoading, setIsLoading] = useState(false);
  const { register, handleSubmit } = useForm();

  return (
    <form onSubmit={handleSubmit(async (data) => {
      setIsLoading(true);
      try {
        const response = await fetch("/api/register", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(data),
        });
        if (!response.ok) {
          throw new Error(`Register failed: ${response.status}`);
        }
      } catch (error) {
        console.error("Error registering user:", error);
      } finally {
        setIsLoading(false);
      }
    })}>
      <input {...register("username")} placeholder="Username" />
      <input {...register("email")} placeholder="Email" />
      <input {...register("password")} type="password" placeholder="Password" />
      <Button type="submit" disabled={isLoading}>
        {isLoading ? "Registering..." : "Register"}
      </Button>
    </form>
  );
}