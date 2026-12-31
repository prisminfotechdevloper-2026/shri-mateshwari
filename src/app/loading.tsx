/**
 * Lightweight route transition skeleton (Server Component) —
 * prevents blank screen flash while cookie-aware routes render.
 */
export default function Loading() {
  return (
    <main
      id="main-content"
      aria-busy="true"
      aria-label="Loading page"
      className="flex-1 bg-canvas"
    >
      <div className="mx-auto max-w-[1280px] animate-pulse px-4 py-10 sm:px-8 sm:py-14 lg:px-12">
        <div className="h-4 w-36 rounded-full bg-surface-alt" />
        <div className="mt-3 h-10 w-3/4 max-w-[520px] rounded-xl bg-surface-alt" />
        <div className="mt-3 h-4 w-2/3 max-w-[440px] rounded-full bg-surface-alt/80" />
        <div className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-3">
          <div className="aspect-[4/3] rounded-2xl bg-surface-alt/70" />
          <div className="aspect-[4/3] rounded-2xl bg-surface-alt/70" />
          <div className="hidden aspect-[4/3] rounded-2xl bg-surface-alt/70 lg:block" />
        </div>
      </div>
    </main>
  );
}
