import { useState, useEffect } from "react";
import axios from "axios";
import './PaymentGateway.css'

const API_URL = "http://localhost:5000";

const PaymentGateway = ({ product, onClose }) => {
    console.log(product)
    const [address, setAddress] = useState(null);
    const [editing, setEditing] = useState(false);
    const token = localStorage.getItem("token");
    const price = product.price?.$numberDecimal;
    const discountPrice = product.discountPrice?.$numberDecimal;

    useEffect(() => {
        const fetchAddress = async () => {
            try {
                const response = await axios.get(`${API_URL}/auth/profile`, {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                });
                if (response.data) {
                    console.log(response.data)
                    const addr = response.data.address;
                    const formatted = `${addr.street}, ${addr.city}, ${addr.state} - ${addr.postalCode}, ${addr.country}`;
                    setAddress(formatted);
                }
            } catch (err) {
                console.error("Error fetching address", err);
            }
        };

        fetchAddress();
    });

    const handleBuy = async () => {
        const orderPayload = {
            items: [
                {
                    productId: product._id,
                    quantity: 1,
                },
            ],
            totalAmount: product.discountPrice ?? product.price,
            paymentMethod: "COD",
            shippingAddress: address,
            isPaid: false,
            paidAt: null,
        };

        try {
            const res = await axios.post(`${API_URL}/order`, orderPayload, {
                headers: { Authorization: `Bearer ${token}` },
            });
            console.log(res)
            alert("Order placed successfully!");
            onClose();
        } catch (err) {
            console.error("Order placement failed:", err);
            alert("Something went wrong!");
        }
    };

    return (
        <div className="modal-overlay">
            <div className="modal">
                <button className="close-btn" onClick={onClose}>✖</button>

                <h2 className="modal-title">Order Summary</h2>

                <div className="product-details">
                    <img
                        src={product.imageUrl ? `http://localhost:5000${product.imageUrl}` : "/img.jpg"}
                        alt={product.name}
                        className="product-img"
                    />
                    <div className="product-info">
                        <h3>{product.name}</h3>
                        <p className="short-desc">{product.shortDescription}</p>
                        <p className="brand-store">
                            <strong>Brand:</strong> {product.brand} <br />
                            <strong>Store:</strong> {product.storeName}
                        </p>
                        <p className="price">
                            ₹{discountPrice ?? price}
                            {discountPrice && (
                                <span className="old-price">₹{price}</span>
                            )}
                        </p>
                        <p className="rating">⭐ {product.averageRating} / 5</p>
                    </div>
                </div>

                <div className="address-section">
                    <h3>Delivery Address</h3>
                    {editing ? (
                        <textarea
                            value={address}
                            onChange={(e) => setAddress(e.target.value)}
                            className="address-input"
                        />
                    ) : (
                        <p className="address">{address}</p>
                    )}
                    <button className="edit-btn" onClick={() => setEditing(!editing)}>
                        {editing ? "Save Address" : "Edit Address"}
                    </button>
                </div>

                <div className="modal-actions">
                    <button className="btn buy" onClick={handleBuy}>Buy Now</button>
                    <button className="btn cancel" onClick={onClose}>Cancel</button>
                </div>
            </div>
        </div>


    );
};

export default PaymentGateway