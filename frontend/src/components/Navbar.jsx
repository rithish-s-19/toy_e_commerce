import { Link, useLocation } from "react-router-dom";

// Component 2: NavNotifications with React Router
export function NavNotifications() {
  const location = useLocation();
  const isActive = location?.pathname === "/notifications";

  return (
    <Link
      to="/notifications"
      className={`notification ${isActive ? "active" : ""}`}
      title="Notifications"
    >
      Notifications
    </Link>
  );
}

// Component 3: NavCart with React Router
export function NavCart() {
  const location = useLocation();
  const isActive = location?.pathname === "/cart";

  return (
    <Link
      to="/cart"
      className={`nav-cart ${isActive ? "active" : ""}`}
      title="Cart"
    >
      Cart
    </Link>
  );
}

// Component 4: NavProfile with React Router
export function NavProfile({ user }) {
  const location = useLocation();
  const isActive = location?.pathname === "/profile";
  const displayName = user?.name || "Admin";

  return (
    <Link
      to="/profile"
      className={`admin-profile ${isActive ? "active" : ""}`}
      title="Admin Profile"
    >
      {displayName}
    </Link>
  );
}

function Navbar({ user }) {
  return (
    <header className="navbar">
      <div className="navbar-right">
        <NavCart />
        <NavNotifications />
        <NavProfile user={user} />
      </div>
    </header>
  );
}

export default Navbar;
