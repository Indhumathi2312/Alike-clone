import Link from "next/link";

export default function NotFound() {
  return (
    <section className="flex min-h-[75dvh] flex-col items-center justify-center px-8 pt-32 pb-20 text-center">
      <div className="flex max-w-[540px] flex-col items-center gap-6">
        <span className="caption rounded-full bg-brand-pink px-3.5 py-1 text-foreground">
          404
        </span>
        <h2 className="text-foreground">Page not found</h2>
        <p className="text-secondary-foreground opacity-70">
          The page you are looking for does not exist or has been moved.
        </p>
        <Link
          href="/"
          className="inline-flex h-size-48 items-center justify-center rounded-full bg-primary px-6 font-medium text-primary-foreground no-underline transition-opacity hover:opacity-85 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
        >
          Back to home
        </Link>
      </div>
    </section>
  );
}
