import React, { useState, useEffect } from "react";
import axios from "axios";
import "./address.css";

const API_URL = "http://localhost:5000/auth"; 

const Address = ({user}) => {
  const [address, setAddress] = useState(null); 
  const [formData, setFormData] = useState({
    Street: "",
    City: "",
    State: "",
    postalCode: "",
    Country: "",
  });
  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
    setAddress(user.address)
  }, [user.address]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      console.log(formData)
      const response = await axios.put(`${API_URL}/update-profile`, formData, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });

      setAddress(response.data); 
      setIsEditing(false);
    } catch (err) {
      console.error("Error saving address", err);
    }
  };

  return (
    <div className="address_container">
      <h2>My Address</h2>

      {address && !isEditing ? (
        <div className="address_card">
          <p>{address.street}</p>
          <p>{address.city} {address.postalCode}, {address.state} </p>
          <p>{address.country}</p>
          <button onClick={() => {
            setFormData(address);
            setIsEditing(true);
          }}>
            Edit Address
          </button>
        </div>
      ) : (
        <form className="address_form" onSubmit={handleSubmit}>
          <input
            type="text"
            name="street"
            placeholder="Street"
            value={formData.Street}
            onChange={handleChange}
            required
          />
          <input
            type="text"
            name="city"
            placeholder="City"
            value={formData.City}
            onChange={handleChange}
            required
          />
          <input
            type="text"
            name="state"
            placeholder="State"
            value={formData.State}
            onChange={handleChange}
            required
          />
          <input
            type="text"
            name="postalCode"
            placeholder="postal Code"
            value={formData.postalCode}
            onChange={handleChange}
            required
          />
          <input
            type="text"
            name="country"
            placeholder="Country"
            value={formData.Country}
            onChange={handleChange}
            required
          />

          <button type="submit">{isEditing ? "Update" : "Save"}</button>
        </form>
      )}
    </div>
  );
};

export default Address;
