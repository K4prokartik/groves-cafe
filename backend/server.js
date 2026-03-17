const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");

const app = express();

app.use(cors());
app.use(express.json());

/* MongoDB connect */
mongoose.connect("mongodb+srv://kartik:<db_password>@cluster0.o4qgl.mongodb.net/?appName=Cluster0")
.then(() => console.log("MongoDB connected"))
.catch(err => console.log(err));

/* Order Schema */
const OrderSchema = new mongoose.Schema({
  items: Array,
  totalPrice: Number,
  createdAt: {
    type: Date,
    default: Date.now
  }
});

const Order = mongoose.model("Order", OrderSchema);

/* Test route */
app.get("/", (req, res) => {
  res.send("Cafe backend running successfully");
});

/* Create order */
app.post("/order", async (req, res) => {
  try {
    const newOrder = new Order(req.body);

    await newOrder.save();

    res.json({
      message: "Order received successfully",
      order: newOrder
    });

  } catch (error) {
    res.status(500).json({ error: "Failed to save order" });
  }
});

/* Get all orders */
app.get("/orders", async (req, res) => {
  try {
    const orders = await Order.find();

    res.json(orders);

  } catch (error) {
    res.status(500).json({ error: "Failed to fetch orders" });
  }
});

/* Server start */
app.listen(5000, () => {
  console.log("Server running on port 5000");
});