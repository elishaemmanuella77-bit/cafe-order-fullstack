import { Link } from "react-router-dom";

function AdminDashboard() {
  return (
    <div className="page">
      <div className="page-header">
        <h1>Admin Dashboard</h1>
        <p>Kelola semua data café dari menu, customer, order, sampai user.</p>
      </div>

      <div className="dashboard-grid">
        <Link to="/menu" className="dashboard-card">
          <div className="dashboard-icon">☕</div>
          <h3>Manage Menu</h3>
          <p>Tambah, edit, hapus, dan lihat menu café.</p>
        </Link>

        <Link to="/customers" className="dashboard-card">
          <div className="dashboard-icon">👥</div>
          <h3>Manage Customers</h3>
          <p>Kelola data customer café.</p>
        </Link>

        <Link to="/orders" className="dashboard-card">
          <div className="dashboard-icon">🧾</div>
          <h3>Manage Orders</h3>
          <p>Kelola semua pesanan café.</p>
        </Link>

        <Link to="/users" className="dashboard-card">
          <div className="dashboard-icon">🔐</div>
          <h3>Users</h3>
          <p>Lihat semua user yang terdaftar.</p>
        </Link>
      </div>
    </div>
  );
}

export default AdminDashboard;
