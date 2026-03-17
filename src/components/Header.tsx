import { MapPin, Clock } from "lucide-react";

export function Header() {
  return (
    <header className="px-4 pt-[max(1rem,env(safe-area-inset-top))] pb-3 bg-background">
      <div className="max-w-5xl mx-auto">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl font-semibold tracking-tight text-foreground">
              Grove Cafe
            </h1>
            <div className="flex items-center gap-3 mt-0.5">
              <span className="flex items-center gap-1 text-xs text-muted-foreground">
                <MapPin className="w-3 h-3" strokeWidth={1.5} />
                123 Market St
              </span>
              <span className="flex items-center gap-1 text-xs text-accent font-medium">
                <Clock className="w-3 h-3" strokeWidth={1.5} />
                Usually ready in 5 min
              </span>
            </div>
          </div>
          <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center text-primary-foreground font-bold text-sm">
            GC
          </div>
        </div>
      </div>
    </header>
  );
}
