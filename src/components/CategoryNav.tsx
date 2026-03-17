import { useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { categories } from "@/data/menu";
import { cn } from "@/lib/utils";

interface CategoryNavProps {
  activeCategory: string;
  onSelect: (id: string) => void;
}

export function CategoryNav({ activeCategory, onSelect }: CategoryNavProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const activeEl = scrollRef.current?.querySelector(`[data-cat="₹{activeCategory}"]`);
    activeEl?.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
  }, [activeCategory]);

  return (
    <div className="sticky top-0 z-20 bg-background/80 backdrop-blur-xl border-b border-border/50">
      <div
        ref={scrollRef}
        className="flex gap-2 px-4 py-3 overflow-x-auto scrollbar-hide max-w-5xl mx-auto"
      >
        {categories.map((cat) => (
          <Button
            key={cat.id}
            data-cat={cat.id}
            variant={activeCategory === cat.id ? "pillActive" : "pill"}
            size="pill"
            onClick={() => onSelect(cat.id)}
            className={cn(
              "shrink-0 transition-all duration-150",
              activeCategory === cat.id && "shadow-card"
            )}
          >
            <span className="mr-1">{cat.emoji}</span>
            {cat.label}
          </Button>
        ))}
      </div>
    </div>
  );
}
