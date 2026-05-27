import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  deleteOrder,
  getAllOrders,
  updateOrderStatus,
} from "../../api/orderApi";

function OrderListPage() {
  const role = localStorage.getItem("role");
  const userEmail = localStorage.getItem("email");
  const [orders, setOrders] = useState([]);
  const [error, setError] = useState("");

  const fetchOrders = async () => {
    try {
      const response = await getAllOrders();
      let data = response.data;

      if (role === "CUSTOMER") {
        data = data.filter((order) => order.customer?.email === userEmail);
      }

      setOrders(data);
    } catch (err) {
      console.error(err);
      setError("Gagal mengambil data order.");
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm("Yakin mau hapus order ini?");
    if (!confirmDelete) return;

    try {
      await deleteOrder(id);
      fetchOrders();
    } catch (err) {
      console.error(err);
      alert("Gagal hapus order.");
    }
  };

  const handleStatusChange = async (id, statusOrder) => {
    try {
      await updateOrderStatus(id, statusOrder);
      fetchOrders();
    } catch (err) {
      console.error(err);
      alert("Gagal update status order.");
    }
  };

  return (
    <div className="page">
      <div className="page-header row-between">
        <div>
          <h1>{role === "CUSTOMER" ? "My Orders" : "Cafe Orders"}</h1>
          <p>
            {role === "CUSTOMER"
              ? "Daftar order milik customer yang sedang login."
              : "Kelola data order café."}
          </p>
        </div>

        {(role === "ADMIN" || role === "CUSTOMER") && (
          <Link to="/orders/create" className="btn">
            + Add Order
          </Link>
        )}
      </div>

      {error && <div className="alert alert-error">{error}</div>}

      <div className="table-card">
        <table>
          <thead>
            <tr>
              <th>No</th>
              <th>Customer</th>
              <th>Menu</th>
              <th>Jumlah</th>
              <th>Total</th>
              <th>Tanggal</th>
              <th>Status</th>
              <th>Catatan</th>
              {(role === "ADMIN" || role === "STAFF") && <th>Action</th>}
            </tr>
          </thead>

          <tbody>
            {orders.length === 0 ? (
              <tr>
                <td colSpan="9" className="empty">
                  Belum ada data order.
                </td>
              </tr>
            ) : (
              orders.map((order, index) => (
                <tr key={order.id}>
                  <td>{index + 1}</td>
                  <td>{order.customer?.namaCustomer || "-"}</td>
                  <td>{order.menuItem?.namaMenu || "-"}</td>
                  <td>{order.jumlah}</td>
                  <td>
                    Rp {Number(order.totalHarga || 0).toLocaleString("id-ID")}
                  </td>
                  <td>{order.tanggalOrder}</td>
                  <td>
                    <span className="badge badge-warning">
                      {order.statusOrder}
                    </span>
                  </td>
                  <td>{order.catatan}</td>

                  {(role === "ADMIN" || role === "STAFF") && (
                    <td>
                      <div className="action-buttons">
                        <select
                          value={order.statusOrder}
                          onChange={(e) =>
                            handleStatusChange(order.id, e.target.value)
                          }
                        >
                          <option value="PENDING">PENDING</option>
                          <option value="DIPROSES">DIPROSES</option>
                          <option value="SELESAI">SELESAI</option>
                          <option value="DIBATALKAN">DIBATALKAN</option>
                        </select>

                        {role === "ADMIN" && (
                          <>
                            <Link
                              to={`/orders/edit/${order.id}`}
                              className="btn btn-small"
                            >
                              Edit
                            </Link>

                            <button
                              onClick={() => handleDelete(order.id)}
                              className="btn btn-small btn-danger"
                            >
                              Delete
                            </button>
                          </>
                        )}
                      </div>
                    </td>
                  )}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default OrderListPage;
