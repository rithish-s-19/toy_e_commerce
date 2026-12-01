import { Link, useLocation, useNavigate } from "react-router-dom";

const menuItems = [
  { name: "Dashboard", path: "/dashboard" },
  { name: "Products", path: "/products" },
  { name: "My Orders", path: "/my-orders" },
  { name: "Customers", path: "/customers" },
  { name: "Categories", path: "/categories" },
  { name: "Promotions", path: "/promotions" },
  { name: "Reviews", path: "/reviews" },
  { name: "Settings", path: "/settings" }
];

function Sidebar({ onLogout }) {
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogoutClick = () => {
    if (onLogout) {
      onLogout();
    }
    navigate("/login");
  };

  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <h2>
          Toy<span>Joy</span>
        </h2>
      </div>

      <nav className="sidebar-menu">
        {menuItems.map((item) => {
          const isActive =
            location.pathname === item.path ||
            (item.path === "/dashboard" && location.pathname === "/");

          return (
            <Link
              to={item.path}
              className={`menu-item ${isActive ? "active" : ""}`}
              key={item.name}
            >
              {item.name}
            </Link>
          );
        })}
      </nav>

      <div className="sidebar-footer">
        <button
          type="button"
          className="logout-button"
          onClick={handleLogoutClick}
          title="Sign out of ToyJoy Portal"
        >
          🚪 Logout
        </button>
      </div>
    </aside>
  );
}

export default Sidebar;
