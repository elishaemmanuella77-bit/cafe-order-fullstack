import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getAllCustomers } from "../../api/customerApi";
import { getAllMenuItems } from "../../api/menuApi";
import { createOrder, getOrderById, updateOrder } from "../../api/orderApi";

function OrderFormPage() {
  const navigate = useNavigate();
  const { id } = useParams();
  const role = localStorage.getItem("role");
  const userEmail = localStorage.getItem("email");
  const isEdit = Boolean(id);

  const [customers, setCustomers] = useState([]);
  const [menuItems, setMenuItems] = useState([]);

  const [form, setForm] = useState({
    customerId: "",
    menuItemId: "",
    jumlah: 1,
    totalHarga: 0,
    tanggalOrder: "",
    statusOrder: "PENDING",
    catatan: "",
  });

  const [error, setError] = useState("");

  useEffect(() => {
    fetchInitialData();
  }, []);

  useEffect(() => {
    if (isEdit) {
      fetchOrder();
    }
  }, [id]);

  useEffect(() => {
    calculateTotal();
  }, [form.menuItemId, form.jumlah, menuItems]);

  const fetchInitialData = async () => {
    try {
      const [customerResponse, menuResponse] = await Promise.all([
        getAllCustomers(),
        getAllMenuItems(),
      ]);

      let customerData = customerResponse.data;

      if (role === "CUSTOMER") {
        customerData = customerData.filter(
          (customer) => customer.email === userEmail
        );
      }

      setCustomers(customerData);
      setMenuItems(menuResponse.data);

      if (role === "CUSTOMER" && customerData.length > 0) {
        setForm((prev) => ({
          ...prev,
          customerId: customerData[0].id,
        }));
      }
    } catch (err) {
      console.error(err);
      setError("Gagal mengambil data customer/menu.");
    }
  };

  const fetchOrder = async () => {
    try {
      const response = await getOrderById(id);
      const order = response.data;

      setForm({
        customerId: order.customer?.id || "",
        menuItemId: order.menuItem?.id || "",
        jumlah: order.jumlah || 1,
        totalHarga: order.totalHarga || 0,
        tanggalOrder: order.tanggalOrder || "",
        statusOrder: order.statusOrder || "PENDING",
        catatan: order.catatan || "",
      });
    } catch (err) {
      console.error(err);
      setError("Gagal mengambil detail order.");
    }
  };

  const calculateTotal = () => {
    const selectedMenu = menuItems.find(
      (item) => String(item.id) === String(form.menuItemId)
    );

    if (!selectedMenu) return;

    const total = Number(selectedMenu.harga || 0) * Number(form.jumlah || 0);

    setForm((prev) => ({
      ...prev,
      totalHarga: total,
    }));
  };

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const payload = {
      customer: {
        id: Number(form.customerId),
      },
      menuItem: {
        id: Number(form.menuItemId),
      },
      jumlah: Number(form.jumlah),
      totalHarga: Number(form.totalHarga),
      tanggalOrder: form.tanggalOrder,
      statusOrder: form.statusOrder,
      catatan: form.catatan,
    };

    try {
      if (isEdit) {
        await updateOrder(id, payload);
      } else {
        await createOrder(payload);
      }

      navigate("/orders");
    } catch (err) {
      console.error(err);
      setError("Gagal menyimpan order.");
    }
  };

  return (
    <div className="page">
      <div className="form-card">
        <h1>{isEdit ? "Edit Order" : "Create Order"}</h1>
        <p>Buat pesanan café baru.</p>

        {error && <div className="alert alert-error">{error}</div>}

        {role === "CUSTOMER" && customers.length === 0 && (
          <div className="alert alert-error">
            Customer dengan email login belum ada di database Customer. Buat data
            Customer dulu dengan email yang sama.
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Customer</label>
            <select
              name="customerId"
              value={form.customerId}
              onChange={handleChange}
              required
              disabled={role === "CUSTOMER"}
            >
              <option value="">Pilih Customer</option>
              {customers.map((customer) => (
                <option key={customer.id} value={customer.id}>
                  {customer.namaCustomer} - {customer.email}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label>Menu Item</label>
            <select
              name="menuItemId"
              value={form.menuItemId}
              onChange={handleChange}
              required
            >
              <option value="">Pilih Menu</option>
              {menuItems
                .filter((item) => item.statusMenu === "TERSEDIA")
                .map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.namaMenu} - Rp {Number(item.harga).toLocaleString("id-ID")}
                  </option>
                ))}
            </select>
          </div>

          <div className="form-group">
            <label>Jumlah</label>
            <input
              type="number"
              name="jumlah"
              value={form.jumlah}
              onChange={handleChange}
              min="1"
              required
            />
          </div>

          <div className="form-group">
            <label>Total Harga</label>
            <input
              type="number"
              name="totalHarga"
              value={form.totalHarga}
              readOnly
            />
          </div>

          <div className="form-group">
            <label>Tanggal Order</label>
            <input
              type="date"
              name="tanggalOrder"
              value={form.tanggalOrder}
              onChange={handleChange}
              required
            />
          </div>

          {(role === "ADMIN" || role === "STAFF") && (
            <div className="form-group">
              <label>Status Order</label>
              <select
                name="statusOrder"
                value={form.statusOrder}
                onChange={handleChange}
              >
                <option value="PENDING">PENDING</option>
                <option value="DIPROSES">DIPROSES</option>
                <option value="SELESAI">SELESAI</option>
                <option value="DIBATALKAN">DIBATALKAN</option>
              </select>
            </div>
          )}

          <div className="form-group">
            <label>Catatan</label>
            <textarea
              name="catatan"
              value={form.catatan}
              onChange={handleChange}
              rows="4"
            />
          </div>

          <div className="form-actions">
            <button
              type="button"
              className="btn btn-light"
              onClick={() => navigate("/orders")}
            >
              Cancel
            </button>
            <button className="btn">{isEdit ? "Update" : "Save"}</button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default OrderFormPage;
