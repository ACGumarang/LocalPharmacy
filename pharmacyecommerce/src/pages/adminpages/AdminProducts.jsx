import React, { useState, useEffect } from "react";
import "../../assets/adminstyle/adminProducts.css"; 
const AdminProducts = () => {
  const [products, setProducts] = useState([]);
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    price: "",
    image: "",
    category: "",
    isBestSeller: "FALSE",
  });
  const [editIndex, setEditIndex] = useState(null);
  const [editData, setEditData] = useState({});

  const SHEETDB_URL = "https://sheetdb.io/api/v1/vxxagodl8x9iu";

  useEffect(() => {
    fetchProducts();
  }, []);

  // Fetch all products
  const fetchProducts = async () => {
    try {
      const res = await fetch(SHEETDB_URL);
      const data = await res.json();
      setProducts(data);
    } catch (error) {
      console.error("Error fetching products:", error);
    }
  };

 
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // Add new products
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await fetch(SHEETDB_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ data: [formData] }),
      });
      alert(" Product added successfully!");
      setFormData({
        name: "",
        description: "",
        price: "",
        image: "",
        category: "",
        isBestSeller: "FALSE",
      });
      fetchProducts();
    } catch (error) {
      console.error("Error adding product:", error);
    }
  };

  // Delete product
  const handleDelete = async (name) => {
    const confirmDelete = window.confirm(`Delete "${name}"?`);
    if (!confirmDelete) return;

    try {
      await fetch(`${SHEETDB_URL}/name/${name}`, { method: "DELETE" });
      alert(` Product "${name}" deleted successfully!`);
      fetchProducts();
    } catch (error) {
      console.error("Error deleting product:", error);
    }
  };

  // editing producs
  const handleEdit = (index) => {
    setEditIndex(index);
    setEditData(products[index]);
  };

  const handleEditChange = (e) => {
    const { name, value } = e.target;
    setEditData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSave = async (name) => {
    try {
      await fetch(`${SHEETDB_URL}/name/${name}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ data: editData }),
      });
      alert(" Product updated successfully!");
      setEditIndex(null);
      fetchProducts();
    } catch (error) {
      console.error("Error updating product:", error);
    }
  };
  const handleCancel = () => {
    setEditIndex(null);
    setEditData({});
  };


  return (
    <div className="admin-dashboard">
      {/* Main Section */}
      <div className="col-md-9 col-lg-10 ms-md-auto px-0">
        <main className="p-4 min-vh-100">
          <section className="row mb-4">
            <div className="col-md-12">
              <article className="p-4 rounded shadow-sm border-left bg-white">
                <h3 className="mb-3">
                  <i className="bi bi-box-seam me-2"></i>Manage Products
                </h3>

                {/* Product Form */}
                <form className="row g-3" onSubmit={handleSubmit}>
                  <div className="col-md-4">
                    <input
                      type="text"
                      name="name"
                      className="form-control"
                      placeholder="Product Name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="col-md-4">
                    <input
                      type="number"
                      name="price"
                      className="form-control"
                      placeholder="Price (₱)"
                      value={formData.price}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="col-md-4">
                    <select
                      name="category"
                      className="form-select"
                      value={formData.category}
                      onChange={handleChange}
                      required
                    >
                      <option value="">Select Category</option>
                      <option value="Vitamins">Vitamins</option>
                      <option value="Supplements">Supplements</option>
                      <option value="Oil">Oils</option>
                      <option value="Baby Mothercare">Baby & Mothercare</option>
                      <option value="Herb">Herbs</option>
                      <option value="Medical Device">Medical Devices</option>
                      <option value="Personal Care">Personal Care</option>
                    </select>
                  </div>

                  <div className="col-md-6">
                    <input
                      type="text"
                      name="image"
                      className="form-control"
                      placeholder="Image URL"
                      value={formData.image}
                      onChange={handleChange}
                    />
                  </div>
                  <div className="col-md-6">
                    <select
                      name="isBestSeller"
                      className="form-select"
                      value={formData.isBestSeller}
                      onChange={handleChange}
                    >
                      <option value="TRUE">TRUE</option>
                      <option value="FALSE">FALSE</option>
                    </select>
                  </div>
                  <div className="col-12">
                    <textarea
                      name="description"
                      className="form-control"
                      placeholder="Description"
                      value={formData.description}
                      onChange={handleChange}
                      rows="2"
                    ></textarea>
                  </div>
                  <div className="col-12 text-end">
                    <button type="submit" className="btn btn-primary px-4">
                      <i className="bi bi-plus-lg me-1"></i> Add Product
                    </button>
                  </div>
                </form>
              </article>
            </div>
          </section>

          {/* Product Cards */}
      <div className="table-responsive shadow-sm rounded bg-white p-3">
            <table className="table table-hover align-middle">
              <thead className="table-primary">
                <tr>
                  <th>Image</th>
                  <th>Name</th>
                  <th>Description</th>
                  <th>Price (₱)</th>
                  <th>Category</th>
                  <th>Best Seller</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {products.length > 0 ? (
                  products.map((p, index) => (
                    <tr key={index}>
                      <td>
                        <img
                          src={p.image || "https://via.placeholder.com/60"}
                          alt={p.name}
                          style={{
                            width: "60px",
                            height: "60px",
                            objectFit: "cover",
                            borderRadius: "6px",
                          }}
                        />
                      </td>

                      {/* Editable Fields */}
                      <td>
                        {editIndex === index ? (
                          <input
                            type="text"
                            name="name"
                            value={editData.name}
                            onChange={handleEditChange}
                            className="form-control"
                          />
                        ) : (
                          p.name
                        )}
                      </td>

                      <td>
                        {editIndex === index ? (
                          <input
                            type="text"
                            name="description"
                            value={editData.description}
                            onChange={handleEditChange}
                            className="form-control"
                          />
                        ) : (
                          p.description
                        )}
                      </td>

                      <td>
                        {editIndex === index ? (
                          <input
                            type="number"
                            name="price"
                            value={editData.price}
                            onChange={handleEditChange}
                            className="form-control"
                          />
                        ) : (
                          `₱${p.price}`
                        )}
                      </td>

                      <td>
                        {editIndex === index ? (
                          <select
                            name="category"
                            value={editData.category}
                            onChange={handleEditChange}
                            className="form-select"
                          >
                            <option value="Vitamins">Vitamins</option>
                            <option value="Supplements">Supplements</option>
                            <option value="Oil">Oils</option>
                            <option value="Baby Mothercare">Baby & Mothercare</option>
                            <option value="Herb">Herbs</option>
                            <option value="Medical Device">Medical Devices</option>
                            <option value="Personal Care">Personal Care</option>
                          </select>
                        ) : (
                          p.category
                        )}
                      </td>

                      <td>
                        <span
                          className={`badge ${
                            p.isBestSeller === "TRUE" ? "bg-success" : "bg-secondary"
                          }`}
                        >
                          {p.isBestSeller}
                        </span>
                      </td>

                      <td>
                        {editIndex === index ? (
                          <>
                            <button
                              className="btn btn-sm btn-success me-2"
                              onClick={() => handleSave(p.name)}
                            >
                              Save
                            </button>
                            <button
                              className="btn btn-sm btn-secondary"
                              onClick={handleCancel}
                            >
                              Cancel
                            </button>
                          </>
                        ) : (
                          <>
                            <button
                              className="btn btn-sm btn-warning me-2"
                              onClick={() => handleEdit(index)}
                            >
                              Edit
                            </button>
                            <button
                              className="btn btn-sm btn-danger"
                              onClick={() => handleDelete(p.name)}
                            >
                              Delete
                            </button>
                          </>
                        )}
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="7" className="text-center text-muted">
                      No products found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </main>
      </div>
    </div>
  );
};

export default AdminProducts;

