export default function StoreLoading() {
  return (
    <section className="flex flex-col gap-6 animate-pulse">
      <div className="h-8 w-40 rounded bg-zinc-200" />
      <div className="grid gap-6 sm:grid-cols-3">
        {[1, 2, 3].map((item) => (
          <div
            key={item}
            className="h-44 rounded-xl border border-zinc-200 bg-zinc-100 p-5"
          />
        ))}
      </div>
    </section>
  );
}
