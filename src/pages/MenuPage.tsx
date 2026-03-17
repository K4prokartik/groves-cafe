import { useState, useRef, useCallback, useEffect } from "react";
import { Search, X } from "lucide-react";
import { CategoryNav } from "@/components/CategoryNav";
import { MenuCard } from "@/components/MenuCard";
import { CartBar } from "@/components/CartBar";
import { Footer } from "@/components/Footer";
import { categories, menuItems, popularIds } from "@/data/menu";

export default function MenuPage() {
  const [activeCategory, setActiveCategory] = useState("popular");
  const [searchQuery, setSearchQuery] = useState("");
  const sectionRefs = useRef<Record<string, HTMLDivElement | null>>({});

  const scrollToCategory = useCallback((id: string) => {
    setActiveCategory(id);
    setSearchQuery("");
    const el = sectionRefs.current[id];
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 140;
      window.scrollTo({ top, behavior: "smooth" });
    }
  }, []);

  useEffect(() => {
    if (searchQuery) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute("data-section");
            if (id) setActiveCategory(id);
          }
        }
      },
      { rootMargin: "-140px 0px -60% 0px", threshold: 0 }
    );
    Object.values(sectionRefs.current).forEach((el) => {
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [searchQuery]);

  const getItemsForCategory = (catId: string) => {
    if (catId === "popular") {
      return menuItems.filter((item) => popularIds.includes(item.id));
    }
    return menuItems.filter((item) => item.category === catId);
  };

  const filteredItems = searchQuery
    ? menuItems.filter(
        (item) =>
          item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          item.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
          item.category.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : null;

  return (
    <div className="min-h-screen bg-background pt-16">
      {/* Search */}
      <div className="sticky top-16 z-20 bg-background/80 backdrop-blur-xl border-b border-border/50 px-4 py-3">
        <div className="max-w-5xl mx-auto">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" strokeWidth={1.5} />
            <input
              type="text"
              placeholder="Search menu..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full h-10 pl-10 pr-10 rounded-xl bg-secondary text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 transition-all"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute right-3 top-1/2 -translate-y-1/2"
              >
                <X className="w-4 h-4 text-muted-foreground" strokeWidth={1.5} />
              </button>
            )}
          </div>
        </div>
      </div>

      {!searchQuery && (
        <CategoryNav activeCategory={activeCategory} onSelect={scrollToCategory} />
      )}

      <main className="px-4 pt-4 pb-28 max-w-5xl mx-auto">
        {filteredItems ? (
          <div>
            <p className="text-sm text-muted-foreground mb-4">
              {filteredItems.length} result{filteredItems.length !== 1 ? "s" : ""} for "{searchQuery}"
            </p>
            <div className="grid gap-3 sm:grid-cols-2">
              {filteredItems.map((item) => (
                <MenuCard key={item.id} item={item} />
              ))}
            </div>
            {filteredItems.length === 0 && (
              <div className="text-center py-16">
                <p className="text-2xl mb-2">🔍</p>
                <p className="text-muted-foreground">No items found. Try a different search.</p>
              </div>
            )}
          </div>
        ) : (
          categories.map((cat) => {
            const catItems = getItemsForCategory(cat.id);
            if (catItems.length === 0) return null;
            return (
              <section
                key={cat.id}
                ref={(el: HTMLDivElement | null) => { sectionRefs.current[cat.id] = el; }}
                data-section={cat.id}
                className="mb-8"
                style={{ scrollMarginTop: "140px" }}
              >
                <h2 className="text-lg font-semibold text-foreground mb-3 flex items-center gap-2">
                  <span>{cat.emoji}</span>
                  {cat.label}
                </h2>
                <div className="grid gap-3 sm:grid-cols-2">
                  {catItems.map((item) => (
                    <MenuCard key={item.id} item={item} />
                  ))}
                </div>
              </section>
            );
          })
        )}
      </main>

      <CartBar />
      <Footer />
    </div>
  );
}
