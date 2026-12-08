export function SectionHeader({ title }: { title: string }) {
  return (
    <div className="screen-line-after border-x border-edge px-4 py-3">
      <h2 className="font-pixel text-2xl font-semibold sm:text-3xl">{title}</h2>
    </div>
  );
}
