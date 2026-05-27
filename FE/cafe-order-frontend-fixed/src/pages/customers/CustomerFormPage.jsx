import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  createCustomer,
  getCustomerById,
  updateCustomer,
} from "../../api/customerApi";
import FormInput from "../../components/FormInput";

function CustomerFormPage() {
  const navigate = useNavigate();
  const { id } = useParams();
  const isEdit = Boolean(id);

  const [form, setForm] = useState({
    namaCustomer: "",
    email: "",
    noHp: "",
    alamat: "",
  });

  const [error, setError] = useState("");

  useEffect(() => {
    if (isEdit) {
      fetchCustomer();
    }
  }, [id]);

  const fetchCustomer = async () => {
    try {
      const response = await getCustomerById(id);
      setForm(response.data);
    } catch (err) {
      console.error(err);
      setError("Gagal mengambil detail customer.");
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

    try {
      if (isEdit) {
        await updateCustomer(id, form);
      } else {
        await createCustomer(form);
      }

      navigate("/customers");
    } catch (err) {
      console.error(err);
      setError("Gagal menyimpan data customer.");
    }
  };

  return (
    <div className="page">
      <div className="form-card">
        <h1>{isEdit ? "Edit Customer" : "Add Customer"}</h1>
        <p>Isi data customer café.</p>

        {error && <div className="alert alert-error">{error}</div>}

        <form onSubmit={handleSubmit}>
          <FormInput
            label="Nama Customer"
            name="namaCustomer"
            value={form.namaCustomer}
            onChange={handleChange}
            required
          />

          <FormInput
            label="Email"
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            required
          />

          <FormInput
            label="No HP"
            name="noHp"
            value={form.noHp}
            onChange={handleChange}
            required
          />

          <div className="form-group">
            <label>Alamat</label>
            <textarea
              name="alamat"
              value={form.alamat}
              onChange={handleChange}
              rows="4"
            />
          </div>

          <div className="form-actions">
            <button
              type="button"
              className="btn btn-light"
              onClick={() => navigate("/customers")}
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

export default CustomerFormPage;
