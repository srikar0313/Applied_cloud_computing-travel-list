const express = require("express");
const cors = require("cors");
const axios = require("axios");

const app = express();
app.use(cors());

// Packing Service URL
const PACKING_SERVICE_URL =
  process.env.PACKING_SERVICE_URL || "http://packing-service:4000/api/items";

app.get("/api/stats", async (req, res) => {
  try {
    // Fetch items from Packing Service
    const response = await axios.get(PACKING_SERVICE_URL);
    const items = response.data;

    // Calculate stats
    const totalItems = items.length;
    const packedItems = items.filter((item) => item.packed).length;
    const unpackedItems = totalItems - packedItems;
    const percentage =
      totalItems === 0 ? 0 : Math.round((packedItems / totalItems) * 100);

    res.json({
      totalItems,
      packedItems,
      unpackedItems,
      percentage,
    });
  } catch (error) {
    if (error.response) {
      console.error(
        "❌ Response error:",
        error.response.status,
        error.response.data
      );
    } else if (error.request) {
      console.error("❌ No response received:", error.request);
    } else {
      console.error("❌ Error setting up request:", error.message);
    }
    res.status(500).json({ error: "Could not retrieve stats" });
  }
});

const PORT = process.env.PORT || 4001;
app.listen(PORT, () => console.log(`📊 Stats service running on port ${PORT}`));
