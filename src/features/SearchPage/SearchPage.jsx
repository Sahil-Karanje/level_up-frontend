import Navbar from "../../components/Navbar/Navbar";
import "./SearchPage.css";
import { useLocation, useNavigate } from "react-router-dom";

const SearchPage = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const products = location.state?.results || [];

    const goToProduct = (id) => {
        navigate(`/product/${id}`);
    };

    return (
        <>
            <Navbar />
            <div className="searchPage_container">
                {products.length === 0 ? (
                    <p>No products found.</p>
                ) : (
                    <div className="searchPage_grid">
                        {products.map((product) => (
                            <div
                                key={product._id}
                                className="searchPage_card"
                                onClick={() => goToProduct(product._id)}
                            >
                                <img
                                    src={
                                        product.imageUrl
                                            ? `http://localhost:5000${product.imageUrl}`
                                            : "/placeholder.png"
                                    }
                                    alt={product.name}
                                    className="searchPage_img"
                                />
                                <h3>{product.name}</h3>
                                <p>
                                    ₹
                                    {product.discountPrice
                                        ? parseFloat(product.discountPrice.$numberDecimal).toLocaleString()
                                        : parseFloat(product.price.$numberDecimal).toLocaleString()}
                                </p>
                                <p className="searchPage_brand">{product.brand}</p>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </>
    );
};

export default SearchPage;
