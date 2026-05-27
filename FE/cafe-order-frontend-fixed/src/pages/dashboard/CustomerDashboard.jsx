import { Link } from "react-router-dom";

function CustomerDashboard() {
  return (
    <div className="page">
      <div className="page-header">
        <h1>Customer Dashboard</h1>
        <p>Lihat menu café dan buat order baru dengan mudah.</p>
      </div>

      <div className="dashboard-grid">
        <Link to="/menu" className="dashboard-card">
          <div className="dashboard-icon">☕</div>
          <h3>Browse Menu</h3>
          <p>Lihat daftar menu café yang tersedia.</p>
        </Link>

        <Link to="/orders/create" className="dashboard-card">
          <div className="dashboard-icon">🛒</div>
          <h3>Create Order</h3>
          <p>Buat pesanan café baru.</p>
        </Link>

        <Link to="/orders" className="dashboard-card">
          <div className="dashboard-icon">📦</div>
          <h3>My Orders</h3>
          <p>Lihat pesanan milikmu sendiri.</p>
        </Link>
      </div>
    </div>
  );
}

export default CustomerDashboard;
