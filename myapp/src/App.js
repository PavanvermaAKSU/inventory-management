import React, { useState } from "react";
import axios from "axios";
import { FaTrash, FaPlus, FaEye } from "react-icons/fa";

function App() {
  const [products, setProducts] = useState([]);
  const [show, setShow] = useState(false);

  const [form, setForm] = useState({
    id: "",
    name: "",
    category: "",
    price: "",
  });

  const API = "http://127.0.0.1:8000";

  // Fetch products
  const fetchProducts = async () => {
    const res = await axios.get(`${API}/products`);
    setProducts(res.data);
    setShow(true);
  };

  // Handle input
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Add product
  const addProduct = async () => {
    await axios.post(`${API}/products`, {
      id: Number(form.id),
      name: form.name,
      category: form.category,
      price: Number(form.price),
    });

    setForm({ id: "", name: "", category: "", price: "" });
  };

  // Delete product
  const deleteProduct = async (id) => {
    await axios.delete(`${API}/products/${id}`);
    fetchProducts();
  };

  return (
    <div style={{ textAlign: "center", marginTop: "30px" }}>
      <h1>📦 Inventory Dashboard</h1>

      {/* FORM (VERTICAL) */}
      <div style={{
        background: "#fff",
        padding: "20px",
        width: "300px",
        margin: "auto",
        borderRadius: "10px",
        boxShadow: "0 2px 10px rgba(0,0,0,0.1)"
      }}>
        <h3>Add Product</h3>

        <input name="id" placeholder="ID" value={form.id} onChange={handleChange} style={{ width: "90%", margin: "8px" }} />
        <input name="name" placeholder="Name" value={form.name} onChange={handleChange} style={{ width: "90%", margin: "8px" }} />
        <input name="category" placeholder="Category" value={form.category} onChange={handleChange} style={{ width: "90%", margin: "8px" }} />
        <input name="price" placeholder="Price" value={form.price} onChange={handleChange} style={{ width: "90%", margin: "8px" }} />

        <button onClick={addProduct} style={{
          background: "#4CAF50",
          color: "#fff",
          padding: "10px",
          border: "none",
          borderRadius: "5px",
          marginTop: "10px",
          cursor: "pointer"
        }}>
          <FaPlus /> Add Product
        </button>
      </div>

      {/* SHOW BUTTON */}
      <div style={{ marginTop: "20px" }}>
        <button onClick={fetchProducts} style={{
          background: "#2196F3",
          color: "#fff",
          padding: "10px 15px",
          border: "none",
          borderRadius: "5px",
          cursor: "pointer"
        }}>
          <FaEye /> Show Data
        </button>
      </div>

      {/* TABLE (CONDITIONAL) */}
      {show && (
        <table style={{
          margin: "30px auto",
          borderCollapse: "collapse",
          width: "70%",
          background: "#fff",
          boxShadow: "0 2px 10px rgba(0,0,0,0.1)"
        }}>
          <thead style={{ background: "#4CAF50", color: "#fff" }}>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Category</th>
              <th>Price</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {products.map((p) => (
              <tr key={p.id}>
                <td>{p.id}</td>
                <td>{p.name}</td>
                <td>{p.category}</td>
                <td>₹{p.price}</td>
                <td>
                  <button onClick={() => deleteProduct(p.id)} style={{
                    background: "red",
                    color: "#fff",
                    border: "none",
                    padding: "5px 10px",
                    borderRadius: "5px",
                    cursor: "pointer"
                  }}>
                    <FaTrash /> Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default App;