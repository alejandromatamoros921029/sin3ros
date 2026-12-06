import { tickerItems } from "@/lib/sinterceros-data";

const colorMap: Record<string, string> = {
  coral: "bg-coral",
  teal: "bg-teal",
  amber: "bg-amber",
  blue: "bg-blue-brand",
};

export function Ticker() {
  const items = [...tickerItems, ...tickerItems];
  return (
    <div className="hidden md:block w-full border-b border-border bg-foreground text-background overflow-hidden">
      <div className="mx-auto max-w-7xl flex h-9 items-center gap-6 px-6 font-mono text-[11px]">
        <span className="shrink-0 flex items-center gap-2 font-semibold tracking-widest uppercase">
          <span className="size-1.5 rounded-full bg-coral animate-pulse" />
          Live Market
        </span>
        <div className="flex-1 overflow-hidden relative">
          <div className="flex gap-10 animate-ticker w-max">
            {items.map((t, i) => (
              <div key={i} className="flex items-center gap-2 whitespace-nowrap">
                <span className={`size-1.5 rounded-full ${colorMap[t.color]}`} />
                <span className="text-background/60 uppercase">{t.label}:</span>
                <span className="text-background font-medium">{t.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}