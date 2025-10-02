import { useState, useEffect } from 'react';
import axios from "axios";
import "../wishlist/WishList.css";
import { useNavigate } from 'react-router-dom';

const YourOrders = () => {
  const [orderlist, setOrderlist] = useState([]);
  const token = localStorage.getItem("token");
  const navigate = useNavigate();

  const goToProduct = (id) => {
    navigate(`/product/${id}`);
  };

  useEffect(() => {
    const fetchOrderlist = async () => {
      try {
        const res = await axios.get("http://localhost:5000/order", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        setOrderlist(res.data.orders);
      } catch (err) {
        console.error("Error fetching Orderlist:", err);
      }
    };
    fetchOrderlist();
  }, [token]);

  return (
    <div className="wishlist-container">
      <h2 className="wishlist-title">My Order List</h2>
      {orderlist.length === 0 ? (
        <p className="wishlist-empty">No items in your orders.</p>
      ) : (
        <div className="wishlist-grid">
          {orderlist.map((order) =>
            Array.isArray(order.items) &&
            order.items.map((item) => {
              const product = item.productId;
              if (!product) return null;

              const imageUrl = product.imageUrl
                ? `http://localhost:5000${product.imageUrl}`
                : "/img.jpg";
              const total = order.totalAmount?.$numberDecimal ?? "0";

              return (
                <div key={item._id} className="wishlist-card your-order-card" onClick={() => goToProduct(product._id)}>
                  <img src={imageUrl} alt={product.name || "Product"} className="wishlist-img" />
                  <h3>{product.name || "Unnamed Product"}</h3>
                  <p>Quantity: {item.quantity}</p>
                  <p>Total: ₹{total}</p>
                  <p>Payment: {order.paymentMethod || "N/A"}</p>
                  <p>Status: {order.isPaid ? "Paid" : "Pending"}</p>
                  <p className="order-address">Delivery: {order.shippingAddress || "Not Provided"}</p>
                </div>
              );
            })
          )}

        </div>
      )}
    </div>
  );
};

export default YourOrders;
