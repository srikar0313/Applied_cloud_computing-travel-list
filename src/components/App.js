// src/App.js
import { useState, useEffect } from "react";
import Logo from "./Logo.js";
import Form from "./Form";
import PackingLists from "./PackingLists";
import Stats from "./Stats"; // <-- Use the Stats component that fetches its own data
import { getItems, addItem, toggleItem, deleteItem, clearItems } from "./api"; // <-- Import getStats

export default function App() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [refreshKey, setRefreshKey] = useState(0); // <-- NEW: State to force refresh

  useEffect(() => {
    async function fetchItems() {
      try {
        const fetchedItems = await getItems();
        setItems(fetchedItems);
      } catch (err) {
        setError("Failed to fetch items. Is the backend running?");
      } finally {
        setLoading(false);
      }
    }
    fetchItems();
  }, [refreshKey]); // <-- DEPENDS ON refreshKey

  async function handleAddItems(item) {
    try {
      const newItem = await addItem(item.description, item.quantity);
      setItems((prev) => [...prev, newItem]);
      setRefreshKey((prevKey) => prevKey + 1); // <-- INCREMENT TO FORCE REFRESH
    } catch (err) {
      setError("Failed to add item.");
    }
  }

  async function handleToggleItem(id) {
    try {
      const updated = await toggleItem(id);
      setItems((prev) =>
        prev.map((item) => (item._id === updated._id ? updated : item))
      );
      setRefreshKey((prevKey) => prevKey + 1); // <-- INCREMENT TO FORCE REFRESH
    } catch (err) {
      setError("Failed to toggle item.");
    }
  }

  async function handleDeleteItems(id) {
    try {
      await deleteItem(id);
      setItems((prev) => prev.filter((item) => item._id !== id));
      setRefreshKey((prevKey) => prevKey + 1); // <-- INCREMENT TO FORCE REFRESH
    } catch (err) {
      setError("Failed to delete item.");
    }
  }

  async function handleClearList() {
    const confirmClear = window.confirm(
      "Are you sure you want to clear the list?"
    );
    if (confirmClear) {
      try {
        await clearItems();
        setItems([]);
        setRefreshKey((prevKey) => prevKey + 1); // <-- INCREMENT TO FORCE REFRESH
      } catch (err) {
        setError("Failed to clear items.");
      }
    }
  }

  if (loading) {
    return <div className="app">Loading...</div>;
  }

  if (error) {
    return <div className="app">Error: {error}</div>;
  }

  return (
    <div className="app">
      <Logo />
      <Form onAddItems={handleAddItems} />
      <PackingLists
        items={items}
        onDeleteItem={handleDeleteItems}
        onToggleItem={handleToggleItem}
        onClearList={handleClearList}
      />
      <Stats refreshKey={refreshKey} /> {/* <-- PASS REFRESH KEY */}
    </div>
  );
}
