import { Link } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function Dashboard({ toys = [], user, onLogout }) {
  const userName = user?.name || "Admin";

  return (
    <div className="dashboard-layout">
      <Sidebar onLogout={onLogout} />

      <main className="main-content">
        <Navbar user={user} />

        <div className="dashboard-content">
          <div className="welcome-banner">
            <div>
              <h1>Welcome Back, {userName}! 👋</h1>
              <p>Manage your toy catalog, monitor sales, and update inventory.</p>
              <Link to="/products" className="store-button">
                Manage Products &rarr;
              </Link>
            </div>
            <div className="welcome-image">
              🧸 🚗 🎁
            </div>
          </div>

          <section className="stats-grid">
            <div className="stat-card">
              <div className="stat-icon blue">📦</div>
              <div className="stat-info">
                <p>Total Toys in Catalog</p>
                <h2>{toys.length} Items</h2>
                <span>Active in Store</span>
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-icon green">⭐</div>
              <div className="stat-info">
                <p>Top Performing</p>
                <h2>{toys[0]?.name || "Toy Car"}</h2>
                <span>{toys[0]?.sold || "1,250 sold"}</span>
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-icon pink">👥</div>
              <div className="stat-info">
                <p>Active Manager</p>
                <h2>{userName}</h2>
                <span>Online & Authenticated</span>
              </div>
            </div>
          </section>

          <section className="dashboard-card">
            <div className="card-heading">
              <h3>🧸 Toy Catalog Inventory</h3>
              <Link to="/products" className="view-all-link">
                Add or Edit Toys &rarr;
              </Link>
            </div>

            <div className="toys-list">
              {toys.map((toy) => (
                <div className="toy-item" key={toy.id}>
                  <div className="toy-image">{toy.emoji}</div>
                  <div className="toy-info">
                    <h4>{toy.name}</h4>
                    <p>{toy.sold}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>

        <Footer />
      </main>
    </div>
  );
}

export default Dashboard;
