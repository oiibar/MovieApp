import Header from "@/components/Layout/Header";
import Button from "@/components/UI/Button";

export default function NotFound() {
  return (
    <>
      <Header />
      <div className="container py-32 flex flex-col items-center gap-6 text-center">
        <h1 className="text-5xl font-bold">404</h1>
        <p>We couldn&apos;t find the page you were looking for.</p>
        <Button text="Back to Home" variant="glowing" href="/" />
      </div>
    </>
  );
}
