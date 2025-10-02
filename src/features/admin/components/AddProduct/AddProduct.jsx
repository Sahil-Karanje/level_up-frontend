import React, { useState } from "react";
import axios from "axios";
import './addproduct.css'

const AddProduct = ({ user }) => {
  const [formData, setFormData] = useState({
    name: "",
    longDescription: "",
    shortDescription: "",
    price: "",
    discountPrice: "",
    stock: "",
    brand: "",
    category: "",
    subCategory: "",   // 🔹 required in schema
    storeName: user?.storeName || "",  // 🔹 from logged-in user
  });

  const [imageFile, setImageFile] = useState(null);
  const [displayImageFile, setDisplayImageFile] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleFileChange = (e) => {
    setImageFile(e.target.files[0]);
  };

  const handleDisplayFileChange = (e) => {
    setDisplayImageFile(e.target.files[0]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const data = new FormData();

      Object.keys(formData).forEach((key) => {
        let value = formData[key];
        if (["price", "discountPrice", "stock"].includes(key) && value !== "") {
          value = Number(value);
        }
        data.append(key, value);
      });

      if (imageFile) {
        data.append("imageFile", imageFile);
      }

      if (displayImageFile) {
        data.append("displayImageFile", displayImageFile);
      }

      const res = await axios.post(
        "http://localhost:5000/product/add-product",
        data,
        {
          headers: {
            "Content-Type": "multipart/form-data",
            "Authorization": `Bearer ${localStorage.getItem("token")}`
          }
        }
      );

      alert("✅ Product added successfully!");
      console.log(res.data);

      setFormData({
        name: "",
        longDescription: "",
        shortDescription: "",
        price: "",
        discountPrice: "",
        stock: "",
        brand: "",
        category: "",
        subCategory: "",
        storeName: user?.storeName || "",
      });
      setImageFile(null);
    } catch (err) {
      console.error("Error:", err.response?.data || err.message);
      alert("❌ Failed to add product: " + (err.response?.data?.message || err.message));
    }
  };



  return (
    <form className="addProduct_form" onSubmit={handleSubmit}>
      <input type="text" name="name" placeholder="Name" value={formData.name} onChange={handleChange} required className="form_input" />

      <textarea name="longDescription" placeholder="Long Description" value={formData.longDescription} onChange={handleChange} className="form_textarea" />

      <input type="text" name="shortDescription" placeholder="Short Description" value={formData.shortDescription} onChange={handleChange} className="form_input" />

      <input type="number" step="0.01" name="price" placeholder="Price" value={formData.price} onChange={handleChange} required className="form_input" />

      <input type="number" step="0.01" name="discountPrice" placeholder="Discount Price" value={formData.discountPrice} onChange={handleChange} className="form_input" />

      <input type="number" name="stock" placeholder="Stock" value={formData.stock} onChange={handleChange} required className="form_input" />

      <input type="text" name="brand" placeholder="Brand" value={formData.brand} onChange={handleChange} className="form_input" />

      <input type="text" name="category" placeholder="Category" value={formData.category} onChange={handleChange} required className="form_input" />

      <input type="text" name="subCategory" placeholder="Sub Category" value={formData.subCategory} onChange={handleChange} required className="form_input" />

      <input type="file" accept="image/*" onChange={handleFileChange} className="form_file" />

      <input type="file" accept="image/*" onChange={handleDisplayFileChange} className="form_file" />

      <button type="submit" className="form_button">
        Add Product
      </button>
    </form>
  );
};

export default AddProduct;
