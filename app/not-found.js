import Link from "next/link";
import { Button } from "../components/ui/button";

export default function NotFound() {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center gap-6 px-5 text-center">
      <span className="text-7xl font-bold text-gradient">404</span>
      <h1 className="text-2xl font-semibold tracking-tight">
        This page wandered off.
      </h1>
      <p className="max-w-md text-muted-foreground">
        The page you&apos;re looking for doesn&apos;t exist or may have moved.
      </p>
      <Button asChild variant="accent" size="lg">
        <Link href="/">Back home</Link>
      </Button>
    </div>
  );
}
