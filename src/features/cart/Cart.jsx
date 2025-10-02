import React, { useEffect, useState } from "react";
import "./cart.css";
import axios from "axios";
import CartPaymentGateway from "../PaymentGateway/pages/CartPaymentGateway/CartPaymentGateway";
import { useNavigate } from "react-router-dom";
import Navbar from "../../components/Navbar/Navbar";

const Cart = () => {
  const [cartItems, setCartItems] = useState([]);
  const [showCartPaymentGateway, setShowCartPaymentGateway] = useState(false);
  const token = localStorage.getItem("token");
  const navigate = useNavigate();

  useEffect(() => {
    const fetchCart = async () => {
      try {
        const res = await axios.get("http://localhost:5000/cart", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        setCartItems(res.data.cartList);
      } catch (err) {
        console.error("Error fetching cart:", err);
      }
    };

    fetchCart();
  }, [token]);

  const removeFromCart = async (productId) => {
    try {
      await axios.delete(`http://localhost:5000/cart/${productId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      setCartItems((prev) => prev.filter((item) => item._id !== productId));
    } catch (err) {
      console.error("Error removing item:", err);
    }
  };

  const totalAmount = cartItems.reduce((acc, item) => {
    const price =
      item.productId.discountPrice?.$numberDecimal ||
      item.productId.price?.$numberDecimal ||
      0;
    return acc + parseFloat(price) * item.quantity;
  }, 0);

  const goToProduct = (id) => {
    navigate(`/product/${id}`);
  };

  return (
    <>
    <Navbar/>
    <div className="cart-container">
      {showCartPaymentGateway && (
        <CartPaymentGateway
          cartItems={cartItems}
          onClose={() => setShowCartPaymentGateway(false)}
        />
      )}
      <h1 className="cart-heading">Your Cart</h1>

      <div className="summary-card">
        <div className="total-amount">Total: ₹{totalAmount.toLocaleString()}</div>
        <button className="pay-button" onClick={() => setShowCartPaymentGateway(true)}>
          Proceed to Pay
        </button>
      </div>

      <div className="cart-items">
        {cartItems.length === 0 ? (
          <p className="empty-cart">Your cart is empty</p>
        ) : (
          cartItems.map((item) => {
            const product = item.productId;
            const imageUrl = product.imageUrl
              ? `http://localhost:5000${product.imageUrl}`
              : "/img.jpg"; 

            return (
              <div className="cart-card" key={item._id} onClick={() => goToProduct(product._id)}>
                <img src={imageUrl} alt={product.name} className="cart-image" />
                <div className="cart-details">
                  <h2 className="product-name">{product.name}</h2>
                  <p className="product-meta">Brand: {product.brand}</p>
                  <div className="price-box">
                    <span className="discount-price">
                      ₹{product.discountPrice?.$numberDecimal || product.price?.$numberDecimal}
                    </span>
                    {product.discountPrice?.$numberDecimal !== product.price?.$numberDecimal && (
                      <span className="original-price">₹{product.price?.$numberDecimal}</span>
                    )}
                  </div>
                  <p className="quantity">Quantity: {item.quantity}</p>
                </div>

                <button
                  className="remove-button"
                  onClick={(e) => {
                    e.stopPropagation();
                    removeFromCart(item._id);
                  }}
                >
                  Remove
                </button>
              </div>
            );
          })
        )}
      </div>
    </div>
    </>
  );
};

export default Cart;
