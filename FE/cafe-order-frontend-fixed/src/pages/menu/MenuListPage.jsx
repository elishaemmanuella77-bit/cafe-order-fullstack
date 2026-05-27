import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  deleteMenuItem,
  getAllMenuItems,
  updateMenuItem,
} from "../../api/menuApi";

function MenuListPage() {
  const role = localStorage.getItem("role");
  const [menuItems, setMenuItems] = useState([]);
  const [error, setError] = useState("");

  const fetchMenuItems = async () => {
    try {
      const response = await getAllMenuItems();
      setMenuItems(response.data);
    } catch (err) {
      console.error(err);
      setError("Gagal mengambil data menu.");
    }
  };

  useEffect(() => {
    fetchMenuItems();
  }, []);

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm("Yakin mau hapus menu ini?");
    if (!confirmDelete) return;

    try {
      await deleteMenuItem(id);
      fetchMenuItems();
    } catch (err) {
      console.error(err);
      alert("Gagal hapus menu.");
    }
  };

  const handleToggleStatus = async (item) => {
    const newStatus = item.statusMenu === "TERSEDIA" ? "HABIS" : "TERSEDIA";

    try {
      await updateMenuItem(item.id, {
        ...item,
        statusMenu: newStatus,
      });

      fetchMenuItems();
    } catch (err) {
      console.error(err);
      alert("Gagal update status menu.");
    }
  };

  return (
    <div className="page">
      <div className="page-header row-between">
        <div>
          <h1>Menu Items</h1>
          <p>Daftar menu café.</p>
        </div>

        {role === "ADMIN" && (
          <Link to="/menu/create" className="btn">
            + Add Menu
          </Link>
        )}
      </div>

      {error && <div className="alert alert-error">{error}</div>}

      <div className="table-card">
        <table>
          <thead>
            <tr>
              <th>No</th>
              <th>Nama Menu</th>
              <th>Kategori</th>
              <th>Harga</th>
              <th>Status</th>
              <th>Deskripsi</th>
              {(role === "ADMIN" || role === "STAFF") && <th>Action</th>}
            </tr>
          </thead>

          <tbody>
            {menuItems.length === 0 ? (
              <tr>
                <td colSpan="7" className="empty">
                  Belum ada data menu.
                </td>
              </tr>
            ) : (
              menuItems.map((item, index) => (
                <tr key={item.id}>
                  <td>{index + 1}</td>
                  <td>{item.namaMenu}</td>
                  <td>{item.kategoriMenu}</td>
                  <td>Rp {Number(item.harga).toLocaleString("id-ID")}</td>
                  <td>
                    <span
                      className={
                        item.statusMenu === "TERSEDIA"
                          ? "badge badge-success"
                          : "badge badge-danger"
                      }
                    >
                      {item.statusMenu}
                    </span>
                  </td>
                  <td>{item.deskripsi}</td>

                  {(role === "ADMIN" || role === "STAFF") && (
                    <td>
                      <div className="action-buttons">
                        {role === "ADMIN" && (
                          <>
                            <Link
                              to={`/menu/edit/${item.id}`}
                              className="btn btn-small"
                            >
                              Edit
                            </Link>

                            <button
                              onClick={() => handleDelete(item.id)}
                              className="btn btn-small btn-danger"
                            >
                              Delete
                            </button>
                          </>
                        )}

                        {role === "STAFF" && (
                          <button
                            onClick={() => handleToggleStatus(item)}
                            className="btn btn-small btn-warning"
                          >
                            Toggle Status
                          </button>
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

export default MenuListPage;
