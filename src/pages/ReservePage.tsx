import { useState } from "react";
import { motion } from "framer-motion";
import { Calendar, Clock, Users, Phone, User, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Footer } from "@/components/Footer";
import { toast } from "sonner";

const timeSlots = ["9:00 AM", "10:00 AM", "11:00 AM", "12:00 PM", "1:00 PM", "2:00 PM", "3:00 PM", "4:00 PM", "5:00 PM", "6:00 PM", "7:00 PM", "8:00 PM"];

export default function ReservePage() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "",
    phone: "",
    date: "",
    time: "",
    people: "2",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.phone || !form.date || !form.time) {
      toast.error("Please fill all fields");
      return;
    }
    setSubmitted(true);
    toast.success("Reservation confirmed!");
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-background pt-16">
        <div className="max-w-lg mx-auto px-4 py-20 text-center">
          <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 300, damping: 20 }}>
            <CheckCircle2 className="w-16 h-16 text-primary mx-auto mb-4" strokeWidth={1.5} />
          </motion.div>
          <h1 className="text-3xl font-bold text-foreground">Reservation Confirmed!</h1>
          <div className="mt-6 bg-card rounded-2xl shadow-card p-6 text-left space-y-3">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Name</span>
              <span className="font-medium text-foreground">{form.name}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Date</span>
              <span className="font-medium text-foreground">{form.date}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Time</span>
              <span className="font-medium text-foreground">{form.time}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Guests</span>
              <span className="font-medium text-foreground">{form.people}</span>
            </div>
          </div>
          <p className="mt-6 text-sm text-muted-foreground">A confirmation will be sent to your phone.</p>
          <Button onClick={() => { setSubmitted(false); setForm({ name: "", phone: "", date: "", time: "", people: "2" }); }} className="mt-4">
            Make Another Reservation
          </Button>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background pt-16">
      <div className="max-w-2xl mx-auto px-4 py-12">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
          <h1 className="text-3xl md:text-4xl font-bold text-foreground">Reserve a Table</h1>
          <p className="mt-2 text-muted-foreground">Book your spot and skip the wait.</p>
        </motion.div>

        <motion.form
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          onSubmit={handleSubmit}
          className="mt-8 space-y-5"
        >
          <div className="bg-card rounded-2xl shadow-card p-6 space-y-5">
            <div>
              <label className="text-sm font-medium text-foreground flex items-center gap-2 mb-2">
                <User className="w-4 h-4 text-muted-foreground" strokeWidth={1.5} />
                Full Name
              </label>
              <input
                type="text"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="John Doe"
                className="w-full h-11 px-4 rounded-xl bg-secondary text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30"
              />
            </div>

            <div>
              <label className="text-sm font-medium text-foreground flex items-center gap-2 mb-2">
                <Phone className="w-4 h-4 text-muted-foreground" strokeWidth={1.5} />
                Phone Number
              </label>
              <input
                type="tel"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                placeholder="+1 (555) 123-4567"
                className="w-full h-11 px-4 rounded-xl bg-secondary text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium text-foreground flex items-center gap-2 mb-2">
                  <Calendar className="w-4 h-4 text-muted-foreground" strokeWidth={1.5} />
                  Date
                </label>
                <input
                  type="date"
                  value={form.date}
                  onChange={(e) => setForm({ ...form, date: e.target.value })}
                  min={new Date().toISOString().split("T")[0]}
                  className="w-full h-11 px-4 rounded-xl bg-secondary text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
                />
              </div>
              <div>
                <label className="text-sm font-medium text-foreground flex items-center gap-2 mb-2">
                  <Users className="w-4 h-4 text-muted-foreground" strokeWidth={1.5} />
                  Guests
                </label>
                <select
                  value={form.people}
                  onChange={(e) => setForm({ ...form, people: e.target.value })}
                  className="w-full h-11 px-4 rounded-xl bg-secondary text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
                >
                  {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                    <option key={n} value={n}>{n} {n === 1 ? "person" : "people"}</option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="text-sm font-medium text-foreground flex items-center gap-2 mb-2">
                <Clock className="w-4 h-4 text-muted-foreground" strokeWidth={1.5} />
                Time Slot
              </label>
              <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                {timeSlots.map((slot) => (
                  <button
                    key={slot}
                    type="button"
                    onClick={() => setForm({ ...form, time: slot })}
                    className={`h-10 rounded-xl text-sm font-medium transition-all ₹{
                      form.time === slot
                        ? "bg-primary text-primary-foreground shadow-card"
                        : "bg-secondary text-muted-foreground hover:text-foreground hover:bg-muted"
                    }`}
                  >
                    {slot}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <Button type="submit" variant="addToCart" size="lg" className="w-full">
            Confirm Reservation
          </Button>
        </motion.form>
      </div>
      <Footer />
    </div>
  );
}
