"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { isLoggedIn } from "@/lib/auth";

export default function Page() {
  const router = useRouter();

  useEffect(() => {
    if (isLoggedIn()) router.replace("/home");
    else router.replace("/login");
  }, [router]);

  return <div className="p-6 text-center">Loading...</div>;
}
