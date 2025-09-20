const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

const MONGO_URI =
  process.env.MONGO_URI || "mongodb://localhost:27017/packingdb";

mongoose
  .connect(MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log("Connected to MongoDB"))
  .catch((err) => console.error("Mongo connection error:", err));

// Define item schema
const itemSchema = new mongoose.Schema(
  {
    description: String,
    quantity: Number,
    packed: Boolean,
  },
  { timestamps: true }
);

const Item = mongoose.model("Item", itemSchema);

// Routes
app.get("/api/items", async (req, res) => {
  const items = await Item.find().sort({ createdAt: 1 });
  res.json(items);
});

app.post("/api/items", async (req, res) => {
  const { description, quantity } = req.body;
  const newItem = new Item({ description, quantity, packed: false });
  await newItem.save();
  res.status(201).json(newItem);
});

app.patch("/api/items/:id/toggle", async (req, res) => {
  const { id } = req.params;
  const item = await Item.findById(id);
  if (!item) return res.status(404).send();
  item.packed = !item.packed;
  await item.save();
  res.json(item);
});

app.delete("/api/items/:id", async (req, res) => {
  await Item.findByIdAndDelete(req.params.id);
  res.status(204).send();
});

app.delete("/api/items", async (req, res) => {
  await Item.deleteMany({});
  res.status(204).send();
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () =>
  console.log(`Packing service listening on port ${PORT}`)
);
