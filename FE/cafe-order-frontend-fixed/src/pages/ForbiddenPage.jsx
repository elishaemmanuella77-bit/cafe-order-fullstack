import { Link } from "react-router-dom";

function ForbiddenPage() {
  const role = localStorage.getItem("role");

  const getDashboardPath = () => {
    if (role === "ADMIN") return "/admin";
    if (role === "STAFF") return "/staff";
    return "/customer";
  };

  return (
    <div className="page center-page">
      <div className="forbidden-card">
        <div className="forbidden-icon">🚫</div>
        <h1>Access Denied</h1>
        <p>Kamu tidak punya akses untuk membuka halaman ini.</p>
        <Link to={getDashboardPath()} className="btn">
          Back to Dashboard
        </Link>
      </div>
    </div>
  );
}

export default ForbiddenPage;
