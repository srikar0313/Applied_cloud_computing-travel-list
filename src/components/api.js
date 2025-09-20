// src/api.js

// This is the URL for your Packing Service (port 4000)
const API_URL = "http://localhost:4000/api";

// This is the URL for your Stats Service (port 4001)
const API_STATS_URL = "http://localhost:4001/api";

// Function to fetch items from the Packing Service
export async function getItems() {
  const res = await fetch(`${API_URL}/items`);
  return res.json();
}

// Function to add a new item to the Packing Service
export async function addItem(description, quantity) {
  const res = await fetch(`${API_URL}/items`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ description, quantity }),
  });
  return res.json();
}

// Function to toggle an item in the Packing Service
export async function toggleItem(id) {
  const res = await fetch(`${API_URL}/items/${id}/toggle`, { method: "PATCH" });
  return res.json();
}

// Function to delete an item from the Packing Service
export async function deleteItem(id) {
  await fetch(`${API_URL}/items/${id}`, { method: "DELETE" });
}

// Function to clear all items from the Packing Service
export async function clearItems() {
  await fetch(`${API_URL}/items`, { method: "DELETE" });
}

// This is the function you asked about. It fetches stats from the Stats Service.
export async function getStats() {
  const res = await fetch(`${API_STATS_URL}/stats`);
  if (!res.ok) {
    throw new Error("Failed to fetch stats");
  }
  return res.json();
}
