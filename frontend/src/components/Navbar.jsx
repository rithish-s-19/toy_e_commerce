import { Search, Bell, ChevronDown } from "lucide-react";

function Navbar() {
  return (
    <header className="navbar">
      <div className="search-box">
        <Search size={20} />
        <input type="text" placeholder="Search here..." />
      </div>

      <div className="navbar-right">
        <div className="notification">
          <Bell size={22} />
          <span className="notification-count">3</span>
        </div>

        <div className="admin-profile">
          <div className="admin-avatar">A</div>
          <span>Admin</span>
          <ChevronDown size={17} />
        </div>
      </div>
    </header>
  );
}

export default Navbar;