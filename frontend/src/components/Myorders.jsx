import Sidebar from "./Sidebar";
import Navbar from "./Navbar";
import Footer from "./Footer";

function MyOrders() {
  return (
    <div className="dashboard-layout">
      <Sidebar />

      <main className="main-content">
        <Navbar />

        <div className="dashboard-content">
          <div className="page-heading">
            <h1>My Orders</h1>
          </div>
        </div>

        <Footer />
      </main>
    </div>
  );
}

export default MyOrders;
