/**
 * Fixed, purely decorative atmosphere shared by every page:
 * a blueprint grid, soft electric-blue light pools, and a fine grain.
 */
export function SiteBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      <div className="blueprint-grid absolute inset-0" />

      <div className="absolute -left-[18rem] top-[-22rem] size-[46rem] rounded-full bg-[radial-gradient(closest-side,rgba(37,99,235,0.13),transparent)]" />
      <div className="absolute -right-[22rem] top-[-8rem] size-[58rem] rounded-full bg-[radial-gradient(closest-side,rgba(37,99,235,0.17),transparent_72%)]" />
      <div className="absolute bottom-[-26rem] left-[18%] size-[52rem] rounded-full bg-[radial-gradient(closest-side,rgba(29,78,216,0.09),transparent_70%)]" />

      <div className="grain absolute inset-0" />
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/[0.08] to-transparent" />
    </div>
  );
}
