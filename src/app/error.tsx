"use client";
import { useEffect } from "react";
import Header from "@/components/Layout/Header";
import Button from "@/components/UI/Button";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <>
      <Header />
      <div className="container py-32 flex flex-col items-center gap-6 text-center">
        <h1 className="text-4xl font-bold">Something went wrong</h1>
        <p>We couldn&apos;t load data from TMDB. Please try again.</p>
        <Button text="Try again" variant="glowing" onClick={reset} />
      </div>
    </>
  );
}
