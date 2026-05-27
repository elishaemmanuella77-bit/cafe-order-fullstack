import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  createMenuItem,
  getMenuItemById,
  updateMenuItem,
} from "../../api/menuApi";
import FormInput from "../../components/FormInput";

function MenuFormPage() {
  const navigate = useNavigate();
  const { id } = useParams();
  const isEdit = Boolean(id);

  const [form, setForm] = useState({
    namaMenu: "",
    kategoriMenu: "COFFEE",
    harga: "",
    deskripsi: "",
    statusMenu: "TERSEDIA",
  });

  const [error, setError] = useState("");

  useEffect(() => {
    if (isEdit) {
      fetchMenuItem();
    }
  }, [id]);

  const fetchMenuItem = async () => {
    try {
      const response = await getMenuItemById(id);
      setForm(response.data);
    } catch (err) {
      console.error(err);
      setError("Gagal mengambil detail menu.");
    }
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
      ...form,
      harga: Number(form.harga),
    };

    try {
      if (isEdit) {
        await updateMenuItem(id, payload);
      } else {
        await createMenuItem(payload);
      }

      navigate("/menu");
    } catch (err) {
      console.error(err);
      setError("Gagal menyimpan data menu.");
    }
  };

  return (
    <div className="page">
      <div className="form-card">
        <h1>{isEdit ? "Edit Menu" : "Add Menu"}</h1>
        <p>Isi data menu café.</p>

        {error && <div className="alert alert-error">{error}</div>}

        <form onSubmit={handleSubmit}>
          <FormInput
            label="Nama Menu"
            name="namaMenu"
            value={form.namaMenu}
            onChange={handleChange}
            required
          />

          <div className="form-group">
            <label>Kategori Menu</label>
            <select
              name="kategoriMenu"
              value={form.kategoriMenu}
              onChange={handleChange}
            >
              <option value="COFFEE">COFFEE</option>
              <option value="NON_COFFEE">NON_COFFEE</option>
              <option value="FOOD">FOOD</option>
              <option value="DESSERT">DESSERT</option>
            </select>
          </div>

          <FormInput
            label="Harga"
            type="number"
            name="harga"
            value={form.harga}
            onChange={handleChange}
            required
          />

          <div className="form-group">
            <label>Deskripsi</label>
            <textarea
              name="deskripsi"
              value={form.deskripsi}
              onChange={handleChange}
              rows="4"
            />
          </div>

          <div className="form-group">
            <label>Status Menu</label>
            <select
              name="statusMenu"
              value={form.statusMenu}
              onChange={handleChange}
            >
              <option value="TERSEDIA">TERSEDIA</option>
              <option value="HABIS">HABIS</option>
            </select>
          </div>

          <div className="form-actions">
            <button type="button" className="btn btn-light" onClick={() => navigate("/menu")}>
              Cancel
            </button>
            <button className="btn">{isEdit ? "Update" : "Save"}</button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default MenuFormPage;
