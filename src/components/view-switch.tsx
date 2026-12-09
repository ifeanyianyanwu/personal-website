import Link from "next/link";

const views = [
  { key: "full", label: "Full site", short: "Full", href: "/home" },
  { key: "brief", label: "Quick read", short: "Quick", href: "/" },
] as const;

/**
 * Switches between the full site (home at /home) and the one-page quick read, the default view at /.
 * It marks a mode, not a page, so the active link gets `aria-current="true"`.
 * `compact` shortens the labels below `sm` (the /brief header on a phone).
 */
export function ViewSwitch({
  current,
  compact = false,
  onNavigate,
  className = "",
}: {
  current: (typeof views)[number]["key"];
  compact?: boolean;
  onNavigate?: () => void;
  className?: string;
}) {
  return (
    <nav aria-label="Site view" className={`flex gap-0.5 rounded-full p-[3px] ring-1 ring-line-strong ${className}`}>
      {views.map((v) => (
        <Link
          key={v.key}
          href={v.href}
          onClick={onNavigate}
          aria-current={v.key === current ? "true" : undefined}
          className="inline-flex h-10 flex-1 items-center justify-center rounded-full px-4 text-sm font-medium whitespace-nowrap text-muted transition hover:text-fg aria-[current]:bg-cta aria-[current]:text-cta-fg"
        >
          {compact ? (
            <>
              <span className="sm:hidden">{v.short}</span>
              <span className="max-sm:hidden">{v.label}</span>
            </>
          ) : (
            v.label
          )}
        </Link>
      ))}
    </nav>
  );
}
