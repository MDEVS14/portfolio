export function HatchedSpacer({ height = "h-6" }: { height?: "h-6" | "h-8" }) {
  return (
    <div
      className={`screen-line-after relative ${height} border-x border-edge before:absolute before:-left-[100vw] before:-z-10 before:h-full before:w-[200vw] before:bg-[repeating-linear-gradient(315deg,var(--pattern-fg)_0,var(--pattern-fg)_1px,transparent_0,transparent_50%)] before:bg-[length:10px_10px] [--pattern-fg:color-mix(in_oklab,var(--color-edge)_55%,transparent)]`}
      aria-hidden="true"
    />
  );
}
