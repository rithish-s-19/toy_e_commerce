import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useState, useEffect } from "react";
import Dashboard from "./pages/Dashboard";
import Login from "./pages/Login";
import MyOrders from "./components/Myorders";
import Products from "./components/Products";
import Customers from "./components/Customers";
import Categories from "./components/Categories";
import Promotions from "./components/Promotions";
import Reviews from "./components/Reviews";
import Settings from "./components/Settings";
import Notifications from "./components/Notifications";
import Profile from "./components/Profile";
import Cart from "./components/Cart";
import ErrorBoundary from "./components/ErrorBoundary";
import { getToys, createToyApi, updateToyApi } from "./lib/api";
import "./App.css";

const initialToys = [
  { id: "toy-car", name: "Toy Car", sold: "1,250 sold", emoji: "🚗" },
  { id: "teddy-bear", name: "Teddy Bear", sold: "980 sold", emoji: "🧸" }
];

function App() {
  const [toys, setToys] = useState(initialToys);
  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem("toyjoy_user");
      return saved ? JSON.parse(saved) : { name: "Admin", email: "admin@toyjoy.com" };
    } catch {
      return { name: "Admin", email: "admin@toyjoy.com" };
    }
  });

  // Fetch toys from Express backend on mount
  useEffect(() => {
    let isMounted = true;
    async function loadToysFromBackend() {
      try {
        const backendToys = await getToys();
        if (isMounted && Array.isArray(backendToys) && backendToys.length > 0) {
          setToys(backendToys);
        }
      } catch (err) {
        console.warn("Express backend offline or unreachable, using local fallback state:", err.message);
      }
    }
    loadToysFromBackend();
    return () => {
      isMounted = false;
    };
  }, []);

  function handleLogin(userData) {
    setUser(userData);
    try {
      localStorage.setItem("toyjoy_user", JSON.stringify(userData));
    } catch (err) {
      console.error("Failed to persist user in localStorage", err);
    }
  }

  function handleLogout() {
    setUser(null);
    try {
      localStorage.removeItem("toyjoy_user");
    } catch (err) {
      console.error("Failed to remove user from localStorage", err);
    }
  }

  async function addToy(toy) {
    try {
      const createdToy = await createToyApi(toy);
      if (createdToy) {
        setToys((current) => [...current, createdToy]);
        return;
      }
    } catch (err) {
      console.warn("Backend add toy failed, saving locally:", err.message);
    }
    setToys((currentToys) => [
      ...currentToys,
      { ...toy, id: crypto.randomUUID(), sold: "0 sold" }
    ]);
  }

  async function updateToy(id, updatedFields) {
    try {
      await updateToyApi(id, updatedFields);
    } catch (err) {
      console.warn("Backend update toy failed, saving locally:", err.message);
    }
    setToys((currentToys) =>
      currentToys.map((toy) =>
        toy.id === id ? { ...toy, ...updatedFields } : toy
      )
    );
  }

  return (
    <BrowserRouter>
      <ErrorBoundary>
        <Routes>
          {/* Auth Route */}
          <Route
            path="/login"
            element={
              user ? (
                <Navigate to="/dashboard" replace />
              ) : (
                <Login onLogin={handleLogin} />
              )
            }
          />

          {/* Main Dashboard Routes */}
          <Route
            path="/"
            element={<Dashboard toys={toys} user={user} onLogout={handleLogout} />}
          />
          <Route
            path="/dashboard"
            element={<Dashboard toys={toys} user={user} onLogout={handleLogout} />}
          />

          {/* Feature Routes */}
          <Route path="/my-orders" element={<MyOrders />} />
          <Route
            path="/products"
            element={
              <Products
                toys={toys}
                onAddToy={addToy}
                onUpdateToy={updateToy}
              />
            }
          />
          <Route path="/customers" element={<Customers />} />
          <Route path="/categories" element={<Categories />} />
          <Route path="/promotions" element={<Promotions />} />
          <Route path="/reviews" element={<Reviews />} />
          <Route path="/settings" element={<Settings />} />

          {/* Navbar Component Routes */}
          <Route path="/notifications" element={<Notifications />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/cart" element={<Cart />} />

          {/* Fallback */}
          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Routes>
      </ErrorBoundary>
    </BrowserRouter>
  );
}

export default App;
