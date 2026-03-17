import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, Clock, Star, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Footer } from "@/components/Footer";
import { menuItems, popularIds } from "@/data/menu";
import { getItemImage } from "@/data/images";
import heroCafe from "@/assets/hero-cafe.jpg";

const reviews = [
  { name: "Sarah M.", rating: 5, text: "Best flat white in the city! The atmosphere is so cozy and welcoming.", avatar: "SM" },
  { name: "James R.", rating: 5, text: "My go-to spot every morning. The cold brew is absolutely perfect.", avatar: "JR" },
  { name: "Priya K.", rating: 4, text: "Amazing pastries and great matcha latte. Love the vibe here!", avatar: "PK" },
  { name: "Alex T.", rating: 5, text: "Quick ordering, fantastic food. The sourdough toast is a must-try.", avatar: "AT" },
];

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.5, ease: [0.4, 0, 0.2, 1] as [number, number, number, number] },
  }),
};

export default function HomePage() {
  const popularItems = menuItems.filter((item) => popularIds.includes(item.id)).slice(0, 6);

  return (
    <div className="min-h-screen bg-background">
      {/* Hero */}
      <section className="relative h-[85vh] min-h-[600px] flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <img src={heroCafe} alt="Grove Cafe interior" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-foreground/80 via-foreground/50 to-transparent" />
        </div>
        <div className="relative z-10 max-w-6xl mx-auto px-4 w-full">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.4, 0, 0.2, 1] }}
            className="max-w-xl"
          >
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-accent/90 text-accent-foreground text-xs font-semibold mb-5">
              <Clock className="w-3 h-3" strokeWidth={2} />
              Open now · Usually ready in 5 min
            </span>
            <h1 className="text-4xl md:text-6xl font-bold text-background leading-[1.1] tracking-tight">
              Your perfect cup,{" "}
              <span className="text-accent">crafted daily.</span>
            </h1>
            <p className="mt-4 text-lg text-background/80 max-w-md">
              Specialty coffee, fresh pastries, and wholesome food — made with care at Grove Cafe.
            </p>
            <div className="flex flex-wrap gap-3 mt-8">
              <Link to="/menu">
                <Button variant="cartAction" size="lg" className="gap-2">
                  Order Now <ArrowRight className="w-4 h-4" strokeWidth={2} />
                </Button>
              </Link>
              <Link to="/reserve">
                <Button variant="outline" size="lg" className="bg-background/10 border-background/30 text-background hover:bg-background/20">
                  Reserve a Table
                </Button>
              </Link>
            </div>

            <div className="flex gap-6 mt-10">
              {[
                { icon: Star, label: "4.9 Rating", sub: "500+ reviews" },
                { icon: Users, label: "10K+", sub: "Happy customers" },
              ].map(({ icon: Icon, label, sub }) => (
                <div key={label} className="flex items-center gap-2">
                  <div className="w-10 h-10 rounded-xl bg-background/10 flex items-center justify-center">
                    <Icon className="w-5 h-5 text-accent" strokeWidth={1.5} />
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-background">{label}</div>
                    <div className="text-xs text-background/60">{sub}</div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Popular Items */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="text-center mb-12"
          >
            <motion.h2 variants={fadeUp} custom={0} className="text-3xl md:text-4xl font-bold text-foreground">
              Customer Favorites
            </motion.h2>
            <motion.p variants={fadeUp} custom={1} className="mt-3 text-muted-foreground max-w-md mx-auto">
              Our most loved items, handpicked by thousands of happy customers
            </motion.p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {popularItems.map((item, i) => {
              const image = getItemImage(item.id);
              return (
                <motion.div
                  key={item.id}
                  variants={fadeUp}
                  custom={i + 2}
                  className="bg-card rounded-2xl shadow-card p-5 flex gap-4 items-center hover:shadow-lg transition-shadow group"
                >
                  {image ? (
                    <div className="w-20 h-20 rounded-xl overflow-hidden shrink-0 bg-secondary">
                      <img src={image} alt={item.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300" loading="lazy" />
                    </div>
                  ) : (
                    <div className="w-20 h-20 rounded-xl shrink-0 bg-secondary flex items-center justify-center text-2xl">☕</div>
                  )}
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-foreground">{item.name}</h3>
                    <p className="text-sm text-muted-foreground line-clamp-1 mt-0.5">{item.description}</p>
                    <div className="flex items-center justify-between mt-2">
                      <span className="font-medium tabular-nums text-foreground">₹{item.price.toFixed(2)}</span>
                      <span className="text-xs text-muted-foreground">{item.calories} cal</span>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>

          <div className="text-center mt-10">
            <Link to="/menu">
              <Button variant="default" size="lg" className="gap-2">
                View Full Menu <ArrowRight className="w-4 h-4" strokeWidth={2} />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 px-4 bg-secondary/50">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="grid md:grid-cols-2 gap-12 items-center"
          >
            <motion.div variants={fadeUp} custom={0}>
              <span className="text-accent font-semibold text-sm">Our Story</span>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mt-2">
                More than just a cafe
              </h2>
              <p className="mt-4 text-muted-foreground leading-relaxed">
                Founded in 2020, Grove Cafe started with a simple belief: great coffee brings people together. We source our beans from sustainable farms, bake our pastries fresh every morning, and craft every drink with precision.
              </p>
              <p className="mt-3 text-muted-foreground leading-relaxed">
                Whether you're grabbing a quick espresso on your commute or settling in for a long brunch, we've got you covered.
              </p>
              <div className="grid grid-cols-3 gap-4 mt-8">
                {[
                  { value: "5+", label: "Years" },
                  { value: "50K+", label: "Cups served" },
                  { value: "100%", label: "Organic beans" },
                ].map((stat) => (
                  <div key={stat.label} className="text-center p-4 bg-card rounded-2xl shadow-card">
                    <div className="text-2xl font-bold text-primary">{stat.value}</div>
                    <div className="text-xs text-muted-foreground mt-1">{stat.label}</div>
                  </div>
                ))}
              </div>
            </motion.div>
            <motion.div variants={fadeUp} custom={2} className="rounded-2xl overflow-hidden shadow-card">
              <img src={heroCafe} alt="Inside Grove Cafe" className="w-full h-80 object-cover" />
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Reviews */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="text-center mb-12"
          >
            <motion.h2 variants={fadeUp} custom={0} className="text-3xl md:text-4xl font-bold text-foreground">
              What Our Customers Say
            </motion.h2>
            <motion.p variants={fadeUp} custom={1} className="mt-3 text-muted-foreground">
              Real reviews from our amazing community
            </motion.p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
          >
            {reviews.map((review, i) => (
              <motion.div
                key={review.name}
                variants={fadeUp}
                custom={i + 2}
                className="bg-card rounded-2xl shadow-card p-5"
              >
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-primary-foreground text-xs font-bold">
                    {review.avatar}
                  </div>
                  <div>
                    <div className="font-medium text-sm text-foreground">{review.name}</div>
                    <div className="flex gap-0.5">
                      {Array.from({ length: review.rating }).map((_, j) => (
                        <Star key={j} className="w-3 h-3 fill-accent text-accent" strokeWidth={0} />
                      ))}
                    </div>
                  </div>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">{review.text}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
