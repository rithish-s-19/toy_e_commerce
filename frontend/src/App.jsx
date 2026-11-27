
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Dashboard from "./components/Dashboard";
import MyOrders from "./components/Myorders";
import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Dashboard Page */}
        <Route path="/" element={<Dashboard />} />
        <Route path="/dashboard" element={<Dashboard />} />

        {/* My Orders Page */}
        <Route path="/my-orders" element={<MyOrders />} />

        {/* Redirect unknown pages */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
