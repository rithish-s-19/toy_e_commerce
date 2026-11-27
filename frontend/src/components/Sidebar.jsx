import {
  LayoutDashboard,
  Package,
  ShoppingCart,
  Users,
  Grid,
  Tag,
  Star,
  Settings,
  LogOut
} from "lucide-react";
import { Link, useLocation } from "react-router-dom";

const menuItems = [
  { name: "Dashboard", icon: LayoutDashboard, path: "/dashboard" },
  { name: "Products", icon: Package, path: "#" },
  { name: "My Orders", icon: ShoppingCart, path: "/my-orders" },
  { name: "Customers", icon: Users, path: "#" },
  { name: "Categories", icon: Grid, path: "#" },
  { name: "Promotions", icon: Tag, path: "#" },
  { name: "Reviews", icon: Star, path: "#" },
  { name: "Settings", icon: Settings, path: "#" }
];

function Sidebar() {
  const location = useLocation();

  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <span className="logo-icon">🧸</span>
        <h2>Toy<span>Joy</span></h2>
        <p>Play • Learn • Grow</p>
      </div>

      <nav className="sidebar-menu">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive =
            item.path !== "#" &&
            (location.pathname === item.path ||
              (item.path === "/dashboard" && location.pathname === "/"));

          return (
            <Link
              to={item.path}
              className={`menu-item ${isActive ? "active" : ""}`}
              key={item.name}
            >
              <Icon size={21} />
              <span>{item.name}</span>
            </Link>
          );
        })}
      </nav>

      <div className="logout-item">
        <LogOut size={21} />
        <span>Logout</span>
      </div>

      <div className="sidebar-toy">
        🧸 🚗 🧩
        <p>Make every day playful!</p>
      </div>
    </aside>
  );
}

export default Sidebar;