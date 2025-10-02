import React, { useState } from "react";
import { FaShoppingCart, FaUser, FaBars, FaTimes } from "react-icons/fa";
import "./navbar.css";
import axios from "axios";
import { isAuthenticated } from "../../features/auth/authApi";
import { useNavigate } from "react-router-dom";

const Navbar = () => {
    const [keyword, setKeyword] = useState("");
    const [menuOpen, setMenuOpen] = useState(false);
    const navigate = useNavigate();

    const handleSearchSubmit = async (e) => {
        e.preventDefault();
        if (!keyword.trim()) return;

        try {
            const res = await axios.get(`http://localhost:5000/product/search?q=${keyword}`);
            navigate("/search_page", { state: { results: res.data.products } });
        } catch (err) {
            console.error("Search failed:", err);
        }

        setMenuOpen(false);
    };

    const handleUserClick = (e) => {
        e.preventDefault();
        isAuthenticated() ? navigate("/account") : navigate("/login");
    };

    const handleCartClick = (e) => {
        e.preventDefault();
        isAuthenticated() ? navigate("/cart") : navigate("/login");
    };

    return (
        <nav className="navbar">
            <div className="navbar_logo" onClick={() => navigate("/")}>
                <img src="/navbar_logo.jpg" alt="logo" />
            </div>

            <form className="navbar_search" onSubmit={handleSearchSubmit}>
                <input
                    type="text"
                    placeholder="Search products..."
                    value={keyword}
                    onChange={(e) => setKeyword(e.target.value)}
                />
                <button type="submit">Search</button>
            </form>

            <div className="navbar_right">
                <div className="navbar_icons">
                    <FaShoppingCart className="icon" onClick={handleCartClick} />
                    <FaUser className="icon" onClick={handleUserClick} />
                </div>
                <div className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>
                    {menuOpen ? <FaTimes /> : <FaBars />}
                </div>
            </div>

            {menuOpen && (
                <div className="mobile_menu">
                    <form className="mobile_search" onSubmit={handleSearchSubmit}>
                        <input
                            type="text"
                            placeholder="Search..."
                            value={keyword}
                            onChange={(e) => setKeyword(e.target.value)}
                        />
                        <button type="submit">Go</button>
                    </form>
                    <div className="mobile_icons">
                        <FaShoppingCart className="icon" onClick={handleCartClick} />
                        <FaUser className="icon" onClick={handleUserClick} />
                    </div>
                </div>
            )}
        </nav>
    );
};

export default Navbar;
