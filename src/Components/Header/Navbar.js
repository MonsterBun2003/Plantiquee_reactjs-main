import React, { useState } from 'react';
import Logo from '../../Assets/Images/logo.png';
import Search from '../../Assets/Images/search.png';
import User from '../../Assets/Images/user.png';
import Cart from '../../Assets/Images/cart.png';
import { Link } from 'react-router-dom';
import categories from "../data/navbar.json"; 
import "../../Styles/Variables.css";
import "../../Styles/Navbar.css";

function Navbar() {
    const [openCart, setOpenCart] = useState(false);
    const toggleCart = () => {
        setOpenCart(!openCart);
    }
    return (
        <div className={`container_full`}>
            <div className="container_center">
                <div className="navbar">
                    <div className="navbar_left_side">
                        <Link to="/"><img src={Logo} alt="Logo" /></Link>
                    </div>
                    <div className="navbar_center_side">
                        {categories.map((category) => (
                            <Link to={`/${category.MADM_cha}`} key={category.TENDM_cha}>{category.TENDM_cha}</Link>
                        ))}
                    </div>
                    <div className="navbar_right_side">
                        <button><img src={Search} alt="Search" /></button>
                        <Link to="/loginSignup"><img src={User} alt="User" /></Link>
                        <button onClick={toggleCart}><img src={Cart} alt="Cart" /></button>
                    </div>
                </div>
            </div>
            <div className={`cart_container ${openCart ? "cart_active" : ""}`}>
                <div className='cart_header'>
                    <h1>Giỏ hàng của bạn</h1> <button onClick={toggleCart}>X</button>
                </div>
                <div className='cart_content'>
                    <p>Chưa có sản phẩm nào</p>
                </div>
            </div>
        </div>
    );
};

export default Navbar;
