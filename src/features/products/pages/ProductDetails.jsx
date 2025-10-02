import React, { useEffect, useState } from "react";
import "./ProductDetails.css";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";
import offerImg from '../../../assets/Banner Images/offer.jpg'
import PaymentGateway from "../../PaymentGateway/pages/PaymentGateway";
import Navbar from "../../../components/Navbar/Navbar";

const ProductDetails = () => {
    const { id } = useParams();
    const [product, setProduct] = useState(null);
    const [reviews, setReviews] = useState([]);
    const [similarProducts, setSimilarProducts] = useState([]);
    const [showPaymentGateway, setShowPaymentGateway] = useState(false);
    const navigate = useNavigate();

    const goToProduct = (id)=>{
        navigate(`/product/${id}`);
    }

    useEffect(() => {
        const fetchProduct = async () => {
            const res = await axios.get(`http://localhost:5000/product/${id}`);
            setProduct(res.data);

            const reviewRes = await axios.get(`http://localhost:5000/review/${id}`);
            setReviews(reviewRes.data.reviews);

            const resSimilar = await axios.get(`http://localhost:5000/product/category/${res.data.category}`);
            setSimilarProducts(resSimilar.data.products);
        };
        fetchProduct();
    }, [id]);

    if (!product) return <div>Loading...</div>;

    const handleWishlist = async () => {
        const token = localStorage.getItem("token");
        try {
            const res = await axios.post(
                `http://localhost:5000/wishlist/${id}`,
                {},
                { headers: { Authorization: `Bearer ${token}` } }
            );

            toast.success("✅ Product added to wishlist!");
            return res.data;
        } catch (err) {
            console.error("Wishlist error:", err.response || err.message);

            if (err.response?.status === 400) {
                toast.info("ℹ️ Product already in wishlist!");
            } else if (err.response?.status === 401) {
                toast.error("🔑 Please login to add items to wishlist.");
            } else {
                toast.error("❌ Failed to add product to wishlist.");
            }

            throw err.response?.data || "Error adding to wishlist";
        }
    };

    const handleAddToCart = async () => {
        const token = localStorage.getItem("token");
        try {
            const res = await axios.post(
                `http://localhost:5000/cart`,
                { productId: id },
                { headers: { Authorization: `Bearer ${token}` } }
            );

            toast.success("✅ Product added to cart!");
            return res.data;
        } catch (err) {
            console.error("Cart error:", err.response || err.message);

            if (err.response?.status === 400) {
                toast.info("ℹ️ Product already in cart!");
            } else if (err.response?.status === 401) {
                toast.error("🔑 Please login to add items to cart.");
            } else {
                toast.error("❌ Failed to add product to cart.");
            }

            throw err.response?.data || "Error adding to cart";
        }
    };

    return (
        <>
                <Navbar />
            <div className="productDetails_container">
                {/* LEFT SECTION */}
                <div className="productDetails_left">
                    <div className="productDetails_header">
                        <img
                            src={"http://localhost:5000" + product.imageUrl}
                            alt={product.name}
                            className="productDetails_img"
                        />
                        <div className="productDetails_info">
                            <h1>{product.name}</h1>
                            <p>{product.shortDescription}</p>
                            <h2 className="price">₹{parseFloat(product.price?.$numberDecimal || product.price).toLocaleString()}</h2>
                            <p className="category">Category: {product.category}</p>
                            <p className="stock">
                                {product.isActive ? "In Stock" : "Out of Stock"}
                            </p>
                            <div className="buttons">
                                <button className="btn addCart" onClick={handleAddToCart}>Add to Cart</button>
                                <button className="btn buyNow" onClick={() => setShowPaymentGateway(true)}>Buy Now</button>
                                <button className="btn wishlist" onClick={handleWishlist}>Add to Wishlist</button>
                            </div>
                        </div>
                    </div>

                    <div className="productDetails_desc">
                        <h3>Product Details</h3>

                        <p>Brand: {product.brand}</p>
                        <p>Availabe in Stock: {product.stock}</p>

                        <h3 className="p_desc">Decription</h3>
                        <p>{product.longDescription}</p>
                    </div>

                    <div className="productDetails_reviews">
                        <h3>Customer Reviews</h3>
                        {reviews && reviews.length > 0 ? (
                            reviews.map((rev, idx) => (
                                <div key={idx} className="review_card">
                                    <h4>{rev.userId.name}</h4>
                                    <p>{rev.comment}</p>
                                    <span>Rating: ⭐ {rev.rating}</span>
                                </div>
                            ))
                        ) : (
                            <p>No reviews yet.</p>
                        )}
                    </div>
                </div>

                <div className="productDetails_sidebar">
                    <div className="sidebar_box">
                        <h3>Why Shop With Us?</h3>
                        <ul>
                            <li>🚚 Free & Fast Delivery</li>
                            <li>🔒 100% Secure Payments</li>
                            <li>💳 Cash on Delivery Available</li>
                            <li>↩️ Easy Returns Policy</li>
                        </ul>
                    </div>

                    <div className="sidebar_box">
                        <h3>Trending Now</h3>
                        {similarProducts.slice(0, 3).map(sp => (
                            <div key={sp._id} className="sidebar_product" onClick={()=>goToProduct(sp._id)}>
                                <img src={"http://localhost:5000" + sp.imageUrl} alt={sp.name} />
                                <div>
                                    <p>{sp.name}</p>
                                    <span>₹{parseFloat(product.price?.$numberDecimal || product.price).toLocaleString()}</span>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="sidebar_banner">
                        <img src={offerImg} alt="Offer" />
                    </div>
                </div>

                {showPaymentGateway && (<PaymentGateway product={product} onClose={() => setShowPaymentGateway(false)} />)}
            </div>
        </>
    );

};

export default ProductDetails;
