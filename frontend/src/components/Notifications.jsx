import Sidebar from "./Sidebar";
import Navbar from "./Navbar";
import Footer from "./Footer";

function Notifications() {
  return (
    <div className="dashboard-layout">
      <Sidebar />
      <main className="main-content">
        <Navbar />
        <div className="dashboard-content">
          <div className="page-heading">
            <h1>Notifications</h1>
          </div>
        </div>
        <Footer />
      </main>
    </div>
  );
}

export default Notifications;
