import { motion } from "framer-motion";
import { Minus, Plus, Trash2, ArrowLeft, ArrowRight, MapPin, Bike } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { useCart } from "@/context/CartContext";
import { getItemImage } from "@/data/images";
import { Footer } from "@/components/Footer";
import { menuItems, popularIds } from "@/data/menu";
import { useState } from "react";
import { toast } from "sonner";

export default function CartPage() {
  const { items, updateQuantity, removeItem, totalPrice, totalItems, clearCart } = useCart();
  const [deliveryType, setDeliveryType] = useState<"pickup" | "delivery">("pickup");
  const [ordered, setOrdered] = useState(false);

  if (ordered) {
    return (
      <div className="min-h-screen bg-background pt-16">
        <div className="max-w-lg mx-auto px-4 py-20 text-center">
          <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 300, damping: 20 }}>
            <div className="text-6xl mb-4">🎉</div>
          </motion.div>
          <h1 className="text-3xl font-bold text-foreground">Order Placed!</h1>
          <p className="mt-2 text-muted-foreground">Your order is being prepared. Usually ready in 5 minutes.</p>
          <div className="mt-6 bg-accent/10 rounded-2xl p-4">
            <div className="text-2xl font-bold text-accent tabular-nums">Order #GC-{Math.floor(Math.random() * 9000) + 1000}</div>
            <p className="text-sm text-muted-foreground mt-1">
              {deliveryType === "pickup" ? "Pick up at counter" : "Delivering to your location"}
            </p>
          </div>
          <Link to="/menu">
            <Button className="mt-6">Order More</Button>
          </Link>
        </div>
        <Footer />
      </div>
    );
  }

  if (items.length === 0) {
    const quickAdds = menuItems.filter((item) => popularIds.includes(item.id)).slice(0, 4);
    return (
      <div className="min-h-screen bg-background pt-16">
        <div className="max-w-2xl mx-auto px-4 py-12">
          <h1 className="text-2xl font-bold text-foreground">Your Cart</h1>
          <div className="mt-10 text-center">
            <p className="text-lg font-semibold text-foreground mb-2">Quick Adds</p>
            <p className="text-sm text-muted-foreground mb-6">Popular items to get you started</p>
            <div className="grid gap-3 sm:grid-cols-2">
              {quickAdds.map((item) => {
                const image = getItemImage(item.id);
                return (
                  <QuickAddCard key={item.id} item={item} image={image} />
                );
              })}
            </div>
            <Link to="/menu" className="inline-block mt-6">
              <Button variant="outline">Browse Full Menu</Button>
            </Link>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background pt-16">
      <div className="max-w-2xl mx-auto px-4 py-8 pb-32">
        <div className="flex items-center gap-3 mb-6">
          <Link to="/menu">
            <Button variant="ghost" size="icon">
              <ArrowLeft className="w-5 h-5" strokeWidth={1.5} />
            </Button>
          </Link>
          <h1 className="text-2xl font-bold text-foreground">Your Cart ({totalItems})</h1>
        </div>

        {/* Delivery Type */}
        <div className="bg-card rounded-2xl shadow-card p-1 flex gap-1 mb-6">
          {[
            { id: "pickup" as const, label: "Pickup", icon: MapPin },
            { id: "delivery" as const, label: "Delivery", icon: Bike },
          ].map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => setDeliveryType(id)}
              className={`flex-1 h-11 rounded-xl flex items-center justify-center gap-2 text-sm font-medium transition-all ₹{
                deliveryType === id
                  ? "bg-primary text-primary-foreground shadow-card"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <Icon className="w-4 h-4" strokeWidth={1.5} />
              {label}
            </button>
          ))}
        </div>

        {/* Cart Items */}
        <div className="space-y-3">
          {items.map(({ item, quantity }) => {
            const image = getItemImage(item.id);
            return (
              <motion.div
                key={item.id}
                layout
                className="bg-card rounded-2xl shadow-card p-4 flex gap-3 items-center"
              >
                {image ? (
                  <div className="w-16 h-16 rounded-xl overflow-hidden shrink-0 bg-secondary">
                    <img src={image} alt={item.name} className="w-full h-full object-cover" />
                  </div>
                ) : (
                  <div className="w-16 h-16 rounded-xl shrink-0 bg-secondary flex items-center justify-center text-xl">☕</div>
                )}
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-foreground text-sm">{item.name}</h3>
                  <p className="text-xs text-muted-foreground line-clamp-1">{item.description}</p>
                  <div className="flex items-center justify-between mt-2">
                    <span className="font-medium tabular-nums text-foreground text-sm">₹{(item.price * quantity).toFixed(2)}</span>
                    <div className="flex items-center gap-1">
                      <button
                        onClick={() => updateQuantity(item.id, quantity - 1)}
                        className="w-8 h-8 rounded-lg bg-secondary flex items-center justify-center hover:bg-muted transition-colors"
                      >
                        <Minus className="w-3 h-3" strokeWidth={2} />
                      </button>
                      <span className="w-8 text-center text-sm font-semibold tabular-nums">{quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.id, quantity + 1)}
                        className="w-8 h-8 rounded-lg bg-secondary flex items-center justify-center hover:bg-muted transition-colors"
                      >
                        <Plus className="w-3 h-3" strokeWidth={2} />
                      </button>
                      <button
                        onClick={() => removeItem(item.id)}
                        className="w-8 h-8 rounded-lg flex items-center justify-center text-destructive hover:bg-destructive/10 transition-colors ml-1"
                      >
                        <Trash2 className="w-3 h-3" strokeWidth={2} />
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Summary */}
        <div className="bg-card rounded-2xl shadow-card p-5 mt-6 space-y-3">
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Subtotal</span>
            <span className="font-medium tabular-nums text-foreground">₹{totalPrice.toFixed(2)}</span>
          </div>
          {deliveryType === "delivery" && (
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Delivery fee</span>
              <span className="font-medium tabular-nums text-foreground">₹2.50</span>
            </div>
          )}
          <div className="border-t border-border pt-3 flex justify-between">
            <span className="font-semibold text-foreground">Total</span>
            <span className="font-bold tabular-nums text-foreground text-lg">
              ₹{(totalPrice + (deliveryType === "delivery" ? 2.50 : 0)).toFixed(2)}
            </span>
          </div>
        </div>
      </div>

      {/* Checkout Button */}
      <div className="fixed bottom-0 left-0 right-0 z-30 p-4 pb-[max(1rem,env(safe-area-inset-bottom))] bg-background/80 backdrop-blur-xl border-t border-border/50">
        <div className="max-w-2xl mx-auto">
          <Button
            variant="addToCart"
            size="lg"
            className="w-full gap-2"
            onClick={() => {
              clearCart();
              setOrdered(true);
              toast.success("Order placed successfully!");
            }}
          >
            Place Order · ₹{(totalPrice + (deliveryType === "delivery" ? 2.50 : 0)).toFixed(2)}
            <ArrowRight className="w-4 h-4" strokeWidth={2} />
          </Button>
        </div>
      </div>

      <Footer />
    </div>
  );
}

function QuickAddCard({ item, image }: { item: typeof menuItems[0]; image?: string }) {
  const { addItem } = useCart();
  return (
    <div className="bg-card rounded-2xl shadow-card p-4 flex gap-3 items-center">
      {image ? (
        <div className="w-16 h-16 rounded-xl overflow-hidden shrink-0 bg-secondary">
          <img src={image} alt={item.name} className="w-full h-full object-cover" />
        </div>
      ) : (
        <div className="w-16 h-16 rounded-xl shrink-0 bg-secondary flex items-center justify-center text-xl">☕</div>
      )}
      <div className="flex-1 min-w-0 text-left">
        <h3 className="font-semibold text-foreground text-sm">{item.name}</h3>
        <span className="text-sm font-medium tabular-nums text-foreground">₹{item.price.toFixed(2)}</span>
      </div>
      <Button variant="addToCart" size="sm" onClick={() => { addItem(item); toast.success(`₹{item.name} added`); }}>
        <Plus className="w-4 h-4" strokeWidth={2} />
      </Button>
    </div>
  );
}
