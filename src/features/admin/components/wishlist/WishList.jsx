import React, { useEffect, useState } from "react";
import axios from "axios";
import "./WishList.css";
import { useNavigate } from "react-router-dom";

const WishList = () => {
  const [wishlist, setWishlist] = useState([]);
  const token = localStorage.getItem("token");
  const navigate = useNavigate();

  useEffect(() => {
    const fetchWishlist = async () => {
      try {
        const res = await axios.get("http://localhost:5000/wishlist", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        setWishlist(res.data.wishList);
      } catch (err) {
        console.error("Error fetching wishlist:", err);
      }
    };

    fetchWishlist();
  }, [token]);

  const removeFromWishlist = async (wishlistId) => {
    try {
      await axios.delete(`http://localhost:5000/wishlist/${wishlistId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      setWishlist((prev) => prev.filter((item) => item._id !== wishlistId));
    } catch (err) {
      console.error("Error removing item:", err);
    }
  };

  const goToProduct = (id) => {
    navigate(`/product/${id}`);
  };

  return (
    <div className="wishlist-container">
      <h2 className="wishlist-title">My Wishlist</h2>
      {wishlist.length === 0 ? (
        <p className="wishlist-empty">No items in wishlist.</p>
      ) : (
        <div className="wishlist-grid">
          {wishlist.map((item) => {
            const product = item.productId;
            if (!product || typeof product !== "object") return null;

            const imageUrl = product.displayImageUrl
              ? `http://localhost:5000${product.displayImageUrl}`
              : "/img.jpg";

            const price = product.discountPrice?.$numberDecimal || product.price?.$numberDecimal || "0";

            return (
              <div
                key={item._id}
                className="wishlist-card"
                onClick={() => goToProduct(product._id)}
              >
                <img
                  src={imageUrl}
                  alt={product.name || "Product"}
                  className="wishlist-img"
                />
                <h3>{product.name || "Unnamed Product"}</h3>
                <p>₹{Number(price).toLocaleString("en-IN")}</p>
                <button
                  className="wishlist-btn"
                  onClick={(e) => {
                    e.stopPropagation();
                    removeFromWishlist(item._id);
                  }}
                >
                  Remove
                </button>
              </div>
            );
          })}

        </div>
      )}
    </div>
  );
};

export default WishList;
