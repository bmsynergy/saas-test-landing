export default function Home() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex flex-col items-center gap-8 text-center px-6">
        <h1 className="text-5xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
          saas-test-landing
        </h1>
        <p className="max-w-md text-lg text-zinc-600 dark:text-zinc-400">
          Pipeline de COREdev validado. Next.js + Tailwind funcionando.
        </p>
        <div className="flex items-center gap-2 rounded-full bg-green-100 px-4 py-2 text-sm font-medium text-green-800 dark:bg-green-900 dark:text-green-200">
          <span className="inline-block h-2 w-2 rounded-full bg-green-500" />
          Pipeline OK
        </div>
      </main>
    </div>
  );
}
