import { Link, useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();

  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role");
  const name = localStorage.getItem("name") || localStorage.getItem("email");

  const handleLogout = () => {
    localStorage.clear();
    navigate("/login");
  };

  if (!token) {
    return null;
  }

  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <Link to="/">Cafe Order</Link>
      </div>

      <div className="navbar-links">
        {role === "ADMIN" && (
          <>
            <Link to="/admin">Dashboard</Link>
            <Link to="/menu">Menu</Link>
            <Link to="/customers">Customers</Link>
            <Link to="/orders">Orders</Link>
            <Link to="/users">Users</Link>
          </>
        )}

        {role === "STAFF" && (
          <>
            <Link to="/staff">Dashboard</Link>
            <Link to="/menu">Menu</Link>
            <Link to="/orders">Orders</Link>
          </>
        )}

        {role === "CUSTOMER" && (
          <>
            <Link to="/customer">Dashboard</Link>
            <Link to="/menu">Menu</Link>
            <Link to="/orders">My Orders</Link>
            <Link to="/orders/create">Order Now</Link>
          </>
        )}
      </div>

      <div className="navbar-user">
        <span>{name} · {role}</span>
        <button onClick={handleLogout} className="btn btn-small btn-dark">
          Logout
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
