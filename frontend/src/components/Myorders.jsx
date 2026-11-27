import Sidebar from "./Sidebar";
import Navbar from "./Navbar";
import Footer from "./Footer";
import { Package, Search } from "lucide-react";

const orders = [
  {
    id: "#ORD001",
    product: "Teddy Bear",
    date: "15 June 2025",
    amount: "₹1,250",
    status: "Delivered",
    emoji: "🧸"
  },
  {
    id: "#ORD002",
    product: "Remote Control Car",
    date: "14 June 2025",
    amount: "₹850",
    status: "Processing",
    emoji: "🚗"
  },
  {
    id: "#ORD003",
    product: "Building Blocks",
    date: "13 June 2025",
    amount: "₹1,450",
    status: "Shipped",
    emoji: "🧩"
  },
  {
    id: "#ORD004",
    product: "Toy Robot",
    date: "12 June 2025",
    amount: "₹950",
    status: "Delivered",
    emoji: "🤖"
  }
];

function MyOrders() {
  return (
    <div className="dashboard-layout">

      <Sidebar />

      <main className="main-content">

        <Navbar />

        <div className="dashboard-content">

          <div className="page-heading">
            <h1>My Orders</h1>
            <p>View and manage your toy purchases.</p>
          </div>

          <div className="order-summary">
            <div className="order-summary-card">
              <Package />
              <div>
                <p>Total Orders</p>
                <h2>24</h2>
              </div>
            </div>

            <div className="order-summary-card">
              <Package />
              <div>
                <p>Delivered</p>
                <h2>18</h2>
              </div>
            </div>

            <div className="order-summary-card">
              <Package />
              <div>
                <p>Processing</p>
                <h2>4</h2>
              </div>
            </div>

            <div className="order-summary-card">
              <Package />
              <div>
                <p>Shipped</p>
                <h2>2</h2>
              </div>
            </div>
          </div>

          <div className="dashboard-card orders-page">

            <div className="card-heading">
              <h3>All Orders</h3>

              <div className="search-box order-search">
                <Search size={18} />
                <input placeholder="Search orders..." />
              </div>
            </div>

            <div className="table-wrapper">
              <table>
                <thead>
                  <tr>
                    <th>Order ID</th>
                    <th>Product</th>
                    <th>Date</th>
                    <th>Amount</th>
                    <th>Status</th>
                  </tr>
                </thead>

                <tbody>
                  {orders.map((order) => (
                    <tr key={order.id}>
                      <td>{order.id}</td>

                      <td>
                        <span className="order-product">
                          {order.emoji} {order.product}
                        </span>
                      </td>

                      <td>{order.date}</td>
                      <td>{order.amount}</td>

                      <td>
                        <span className={`status ${order.status.toLowerCase()}`}>
                          {order.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

          </div>

        </div>

        <Footer />

      </main>
    </div>
  );
}

export default MyOrders;