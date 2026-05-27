import { Link } from "react-router-dom";

function StaffDashboard() {
  return (
    <div className="page">
      <div className="page-header">
        <h1>Staff Dashboard</h1>
        <p>Staff bisa melihat menu dan order, serta update status.</p>
      </div>

      <div className="dashboard-grid">
        <Link to="/menu" className="dashboard-card">
          <div className="dashboard-icon">🍰</div>
          <h3>View Menu</h3>
          <p>Lihat menu dan update status tersedia/habis.</p>
        </Link>

        <Link to="/orders" className="dashboard-card">
          <div className="dashboard-icon">📋</div>
          <h3>View Orders</h3>
          <p>Lihat order dan update status pesanan.</p>
        </Link>
      </div>
    </div>
  );
}

export default StaffDashboard;
