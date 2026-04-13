import Link from "next/link";

export default function RegisterPage() {
  return (
    <main className="flex min-h-screen items-center justify-center px-4 py-10">
      <div className="w-full max-w-md space-y-4 rounded-lg border bg-card p-6 text-card-foreground">
        <div className="space-y-2">
          <h1 className="text-xl font-semibold">Register</h1>
          <p className="text-sm text-muted-foreground">
            Registration is not ready yet.
          </p>
        </div>
        <Link className="text-sm font-medium underline" href="/login">
          Back to login
        </Link>
      </div>
    </main>
  );
}
