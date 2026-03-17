import { motion } from "framer-motion";
import { Plus, Minus } from "lucide-react";
import type { MenuItem } from "@/data/menu";
import { getItemImage } from "@/data/images";
import { useCart } from "@/context/CartContext";

interface MenuCardProps {
  item: MenuItem;
}

export function MenuCard({ item }: MenuCardProps) {
  const { items, addItem, updateQuantity } = useCart();
  const cartItem = items.find((ci) => ci.item.id === item.id);
  const quantity = cartItem?.quantity || 0;
  const image = getItemImage(item.id);

  return (
    <motion.div
      layout
      className={`relative bg-card rounded-2xl shadow-card p-4 flex gap-3 items-center transition-opacity ₹{
        !item.available ? "opacity-50" : ""
      }`}
    >
      <div className="flex-1 min-w-0">
        <h3 className="font-semibold text-foreground text-balance leading-tight">{item.name}</h3>
        <p className="text-sm text-muted-foreground mt-0.5 line-clamp-2">{item.description}</p>
        <div className="flex items-center gap-2 mt-2">
        <span className="font-medium tabular-nums text-foreground">₹{item.price}</span>
          <span className="text-xs text-muted-foreground">{item.calories} cal</span>
        </div>
        {!item.available && item.availableAt && (
          <span className="text-xs text-accent font-medium mt-1 inline-block">
            Back at {item.availableAt}
          </span>
        )}
        {item.available && (
          <div className="mt-3">
            {quantity === 0 ? (
              <motion.button
                whileTap={{ scale: 0.92 }}
                onClick={() => addItem(item)}
                className="h-9 px-4 rounded-xl bg-primary text-primary-foreground text-sm font-semibold shadow-card inline-flex items-center gap-1.5 hover:bg-primary/90 transition-colors"
              >
                <Plus className="w-4 h-4" strokeWidth={2} />
                Add
              </motion.button>
            ) : (
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="inline-flex items-center gap-1 bg-primary rounded-xl shadow-card"
              >
                <button
                  onClick={() => updateQuantity(item.id, quantity - 1)}
                  className="h-9 w-9 flex items-center justify-center text-primary-foreground hover:bg-primary/80 rounded-l-xl transition-colors"
                >
                  <Minus className="w-4 h-4" strokeWidth={2} />
                </button>
                <span className="text-sm font-semibold tabular-nums text-primary-foreground w-6 text-center">
                  {quantity}
                </span>
                <button
                  onClick={() => addItem(item)}
                  className="h-9 w-9 flex items-center justify-center text-primary-foreground hover:bg-primary/80 rounded-r-xl transition-colors"
                >
                  <Plus className="w-4 h-4" strokeWidth={2} />
                </button>
              </motion.div>
            )}
          </div>
        )}
      </div>
      {image && (
        <div className="w-24 h-24 rounded-xl overflow-hidden shrink-0 bg-secondary flex items-center justify-center">
          <img src={image} alt={item.name} className="w-full h-full object-cover" loading="lazy" />
        </div>
      )}
      {!image && (
        <div className="w-24 h-24 rounded-xl shrink-0 bg-secondary flex items-center justify-center text-3xl">
          {item.category === "coffee" ? "☕" : item.category === "tea" ? "🍵" : item.category === "pastries" ? "🥐" : item.category === "breakfast" ? "🍳" : "🥤"}
        </div>
      )}
    </motion.div>
  );
}
