import Link from "next/link";

const MESSAGES: Record<string, { title: string; detail: string }> = {
  Configuration: {
    title: "Server is missing required configuration",
    detail:
      "NEXTAUTH_SECRET and DATABASE_URL must be set as environment variables on the deployment for login to work. See the README — once those are set and you redeploy, this page will go away.",
  },
  AccessDenied: {
    title: "Access denied",
    detail: "Your account is not allowed to sign in.",
  },
  Verification: {
    title: "Verification link expired",
    detail: "Please request a new sign-in link.",
  },
  CredentialsSignin: {
    title: "Wrong email or password",
    detail: "Double-check the credentials and try again.",
  },
  Default: {
    title: "Something went wrong",
    detail: "An unexpected authentication error occurred.",
  },
};

export default async function AuthErrorPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const { error } = await searchParams;
  const msg = MESSAGES[error ?? "Default"] ?? MESSAGES.Default;

  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-6 py-16 text-center">
      <div className="max-w-md rounded-2xl bg-white p-8 shadow-sm">
        <h1 className="text-2xl font-semibold text-slate-700">{msg.title}</h1>
        <p className="mt-3 text-sm text-slate-500">{msg.detail}</p>

        {error === "Configuration" && (
          <div className="mt-5 rounded-lg bg-slate-50 p-4 text-left text-xs text-slate-600">
            <p className="font-semibold">Required environment variables:</p>
            <ul className="mt-2 list-disc space-y-1 pl-5">
              <li>
                <code className="rounded bg-white px-1 py-0.5">DATABASE_URL</code>
                {" "}— Postgres connection string
              </li>
              <li>
                <code className="rounded bg-white px-1 py-0.5">NEXTAUTH_SECRET</code>
                {" "}— random 32-byte secret
              </li>
            </ul>
          </div>
        )}

        <div className="mt-6 flex justify-center gap-3">
          <Link href="/" className="btn-pill-secondary inline-flex items-center justify-center">
            HOME
          </Link>
          <Link
            href="/login"
            className="btn-pill-primary inline-flex items-center justify-center"
          >
            BACK TO LOGIN
          </Link>
        </div>
      </div>
    </main>
  );
}
