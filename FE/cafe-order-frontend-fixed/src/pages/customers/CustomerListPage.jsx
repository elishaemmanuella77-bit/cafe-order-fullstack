import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { deleteCustomer, getAllCustomers } from "../../api/customerApi";

function CustomerListPage() {
  const [customers, setCustomers] = useState([]);
  const [error, setError] = useState("");

  const fetchCustomers = async () => {
    try {
      const response = await getAllCustomers();
      setCustomers(response.data);
    } catch (err) {
      console.error(err);
      setError("Gagal mengambil data customer.");
    }
  };

  useEffect(() => {
    fetchCustomers();
  }, []);

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm("Yakin mau hapus customer ini?");
    if (!confirmDelete) return;

    try {
      await deleteCustomer(id);
      fetchCustomers();
    } catch (err) {
      console.error(err);
      alert("Gagal hapus customer.");
    }
  };

  return (
    <div className="page">
      <div className="page-header row-between">
        <div>
          <h1>Customers</h1>
          <p>Kelola data customer café.</p>
        </div>

        <Link to="/customers/create" className="btn">
          + Add Customer
        </Link>
      </div>

      {error && <div className="alert alert-error">{error}</div>}

      <div className="table-card">
        <table>
          <thead>
            <tr>
              <th>No</th>
              <th>Nama Customer</th>
              <th>Email</th>
              <th>No HP</th>
              <th>Alamat</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {customers.length === 0 ? (
              <tr>
                <td colSpan="6" className="empty">
                  Belum ada data customer.
                </td>
              </tr>
            ) : (
              customers.map((customer, index) => (
                <tr key={customer.id}>
                  <td>{index + 1}</td>
                  <td>{customer.namaCustomer}</td>
                  <td>{customer.email}</td>
                  <td>{customer.noHp}</td>
                  <td>{customer.alamat}</td>
                  <td>
                    <div className="action-buttons">
                      <Link
                        to={`/customers/edit/${customer.id}`}
                        className="btn btn-small"
                      >
                        Edit
                      </Link>

                      <button
                        onClick={() => handleDelete(customer.id)}
                        className="btn btn-small btn-danger"
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default CustomerListPage;
