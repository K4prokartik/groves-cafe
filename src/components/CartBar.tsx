import { motion, AnimatePresence } from "framer-motion";
import { ShoppingBag, ArrowRight } from "lucide-react";
import { useCart } from "@/context/CartContext";

export function CartBar() {
  const { items, totalItems, totalPrice } = useCart();

  const sendOrder = async () => {
    const order = {
      items: items,
      total: totalPrice,
      time: new Date()
    };

    await fetch("http://localhost:5000/order", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(order)
    });

    alert("Order placed successfully");
  };

  return (
    <AnimatePresence>
      {totalItems > 0 && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ type: "spring", stiffness: 400, damping: 30 }}
          className="fixed bottom-0 left-0 right-0 z-30 p-4 pb-[max(1rem,env(safe-area-inset-bottom))]"
        >
          <div className="max-w-5xl mx-auto">
            <button
              onClick={sendOrder}
              className="w-full h-14 bg-primary text-primary-foreground rounded-2xl shadow-card flex items-center justify-between px-5 hover:bg-primary/90 transition-colors active:scale-[0.98]"
            >
              <div className="flex items-center gap-3">
                <div className="relative">
                  <ShoppingBag className="w-5 h-5" strokeWidth={1.5} />
                  <span className="absolute -top-1.5 -right-1.5 bg-accent text-accent-foreground text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center tabular-nums">
                    {totalItems}
                  </span>
                </div>
                <span className="font-semibold text-sm">View Cart</span>
              </div>

              <div className="flex items-center gap-2">
                <span className="font-semibold tabular-nums">₹{totalPrice}</span>
                <ArrowRight className="w-4 h-4" strokeWidth={2} />
              </div>
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}