// Temporary page body. Each page that uses it gets built in its own step.
export default function PagePlaceholder({ title, note }: { title: string; note?: string }) {
  return (
    <main className="mx-auto flex min-h-[60vh] max-w-2xl flex-col items-center justify-center gap-3 px-6 text-center">
      <h1 className="text-3xl">{title}</h1>
      <p className="text-muted-foreground">{note ?? "This page is coming in a later step."}</p>
    </main>
  );
}
