import Sidebar from "./Sidebar";
import Navbar from "./Navbar";
import Footer from "./Footer";
import { Link } from "react-router-dom";

import {
  ShoppingCart,
  Users,
  Package,
  IndianRupee,
  Trophy
} from "lucide-react";

const stats = [
  {
    title: "Total Orders",
    value: "1,248",
    percentage: "+12%",
    icon: ShoppingCart,
    color: "blue"
  },
  {
    title: "Total Customers",
    value: "8,520",
    percentage: "+8%",
    icon: Users,
    color: "green"
  },
  {
    title: "Total Products",
    value: "420",
    percentage: "+15%",
    icon: Package,
    color: "pink"
  },
  {
    title: "Total Revenue",
    value: "₹85,000",
    percentage: "+10%",
    icon: IndianRupee,
    color: "yellow"
  }
];

const toys = [
  { name: "Toy Car", sold: "1,250 sold", emoji: "🚗" },
  { name: "Teddy Bear", sold: "980 sold", emoji: "🧸" },
  { name: "Building Blocks", sold: "750 sold", emoji: "🧩" }
];

function Dashboard() {
  return (
    <div className="dashboard-layout">

      <Sidebar />

      <main className="main-content">

        <Navbar />

        <div className="dashboard-content">

          <section className="welcome-banner">
            <div>
              <h1>Welcome Back, Admin! 👋</h1>
              <p>Manage your toy store with ease.</p>
              <button className="store-button">
                View Store →
              </button>
            </div>

            <div className="welcome-image">
              🧸 🚗 🎁
            </div>
          </section>

          <section className="stats-grid">
            {stats.map((item) => {
              const Icon = item.icon;

              return (
                <div className="stat-card" key={item.title}>
                  <div className={`stat-icon ${item.color}`}>
                    <Icon size={25} />
                  </div>

                  <div className="stat-info">
                    <p>{item.title}</p>
                    <h2>{item.value}</h2>
                    <span>↑ {item.percentage} this month</span>
                  </div>
                </div>
              );
            })}
          </section>

          <section className="dashboard-middle">

            <div className="dashboard-card sales-card">
              <div className="card-heading">
                <h3>📊 Sales Overview</h3>
                <span>This Month⌄</span>
              </div>

              <div className="chart-bars">
                {[40, 65, 50, 85, 70, 100].map((height, index) => (
                  <div className="bar-column" key={index}>
                    <div className="bar-track">
                      <div
                        className="bar"
                        style={{ height: `${height}%` }}
                      />
                    </div>
                    <span>
                      {["Jan", "Feb", "Mar", "Apr", "May", "Jun"][index]}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="dashboard-card">
              <div className="card-heading">
                <h3>
                  <Trophy size={21} />
                  Top Selling Toys
                </h3>
              </div>

              {toys.map((toy) => (
                <div className="toy-item" key={toy.name}>
                  <div className="toy-image">{toy.emoji}</div>

                  <div className="toy-info">
                    <h4>{toy.name}</h4>
                    <p>{toy.sold}</p>
                  </div>
                </div>
              ))}
            </div>

          </section>

          <section className="dashboard-card">
            <div className="card-heading">
              <h3>🛒 Recent Orders</h3>
              <Link to="/my-orders" className="view-all-link">View All →</Link>
            </div>

            <div className="table-wrapper">
              <table>
                <thead>
                  <tr>
                    <th>Order ID</th>
                    <th>Customer</th>
                    <th>Amount</th>
                    <th>Status</th>
                  </tr>
                </thead>

                <tbody>
                  <tr>
                    <td>#ORD001</td>
                    <td>Rahul Kumar</td>
                    <td>₹1,250</td>
                    <td>Delivered</td>
                  </tr>

                  <tr>
                    <td>#ORD002</td>
                    <td>Priya Sharma</td>
                    <td>₹850</td>
                    <td>Processing</td>
                  </tr>

                  <tr>
                    <td>#ORD003</td>
                    <td>Amit Singh</td>
                    <td>₹1,450</td>
                    <td>Shipped</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

        </div>

        <Footer />

      </main>
    </div>
  );
}

export default Dashboard;