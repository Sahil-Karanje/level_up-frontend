import { useState, useEffect } from "react";
import axios from "axios";
import "../PaymentGateway.css";

const API_URL = "http://localhost:5000";

const CartPaymentGateway = ({ cartItems, onClose }) => {
  const [address, setAddress] = useState(null);
  const [editing, setEditing] = useState(false);
  const token = localStorage.getItem("token");

  useEffect(() => {
    const fetchAddress = async () => {
      try {
        const response = await axios.get(`${API_URL}/auth/profile`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        if (response.data?.address) {
          const addr = response.data.address;
          const formatted = `${addr.street}, ${addr.city}, ${addr.state} - ${addr.postalCode}, ${addr.country}`;
          setAddress(formatted);
        }
      } catch (err) {
        console.error("Error fetching address", err);
      }
    };

    fetchAddress();
  }, [token]);

  const totalAmount = cartItems.reduce((acc, item) => {
    const price =
      item.productId.discountPrice?.$numberDecimal ||
      item.productId.price?.$numberDecimal ||
      0;
    return acc + parseFloat(price) * item.quantity;
  }, 0);

  const handleBuy = async () => {
    try {
      const items = cartItems.map((item) => ({
        productId: item.productId._id,
        quantity: item.quantity,
      }));

      await axios.post(
        `${API_URL}/yourorder/add-multiple`,
        {
          items,
          totalAmount,
          paymentMethod: "COD",
          shippingAddress: address,
          isPaid: false,
          paidAt: null,
        },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      alert("Order placed successfully!");
      onClose();
    } catch (err) {
      console.error("Order placement failed:", err);
      alert("Something went wrong!");
    }
  };

  return (
    <div className="modal-overlay-cart">
      <div className="modal">
        <button className="close-btn" onClick={onClose}>✖</button>

        <h2 className="modal-title">Cart Order Summary</h2>

        <div className="cart-products-list">
          {cartItems.map((item) => {
            const product = item.productId;
            const imageUrl = product.imageUrl
              ? `http://localhost:5000${product.imageUrl}`
              : "/img.jpg";
            const price =
              product.discountPrice?.$numberDecimal ||
              product.price?.$numberDecimal;

            return (
              <div className="product-details" key={item._id}>
                <img
                  src={imageUrl}
                  alt={product.name}
                  className="product-img"
                />
                <div>
                  <h3>{product.name}</h3>
                  <p className="brand">Brand: {product.brand}</p>
                  <p className="quantity">Quantity: {item.quantity}</p>
                  <p className="price">
                    ₹{price}
                    {product.discountPrice && (
                      <span className="old-price">₹{product.price?.$numberDecimal}</span>
                    )}
                  </p>
                </div>
              </div>
            );
          })}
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

        <div className="total-box">
          <h3>Total: ₹{totalAmount.toLocaleString()}</h3>
        </div>

        <div className="modal-actions">
          <button className="btn buy" onClick={handleBuy}>Buy</button>
          <button className="btn cancel" onClick={onClose}>Cancel</button>
        </div>
      </div>
    </div>
  );
};

export default CartPaymentGateway;
