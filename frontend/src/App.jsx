import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useState, useEffect } from "react";
import Dashboard from "./pages/Dashboard";
import Login from "./pages/Login";
import Register from "./pages/Register";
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
import {
  getToys,
  createToyApi,
  updateToyApi,
  deleteToyApi
} from "./lib/api";
import "./App.css";

function App() {
  const [toys, setToys] = useState([]);
  const [isLoadingToys, setIsLoadingToys] = useState(true);
  const [toyLoadError, setToyLoadError] = useState("");
  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem("toyjoy_user");
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  // Fetch toys from Express backend on mount
  useEffect(() => {
    let isMounted = true;
    async function loadToysFromBackend() {
      try {
        const backendToys = await getToys();
        if (isMounted) {
          setToys(Array.isArray(backendToys) ? backendToys : []);
        }
      } catch (err) {
        if (isMounted) {
          setToyLoadError(err.friendlyMessage || err.message);
        }
      } finally {
        if (isMounted) {
          setIsLoadingToys(false);
        }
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
    const createdToy = await createToyApi(toy);
    setToys((current) => [...current, createdToy]);
  }

  async function updateToy(id, updatedFields) {
    const updatedToy = await updateToyApi(id, updatedFields);
    setToys((current) =>
      current.map((toy) => (toy.id === id ? updatedToy : toy))
    );
  }

  async function deleteToy(id) {
    await deleteToyApi(id);
    setToys((current) => current.filter((toy) => toy.id !== id));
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
          <Route
            path="/register"
            element={
              user ? (
                <Navigate to="/dashboard" replace />
              ) : (
                <Register onLogin={handleLogin} />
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
                isLoading={isLoadingToys}
                loadError={toyLoadError}
                onAddToy={addToy}
                onUpdateToy={updateToy}
                onDeleteToy={deleteToy}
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
