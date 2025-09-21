import React from 'react';
import Logo from "../../Assets/Images/logo-footer.png"
import Tiktokicon from "../../Assets/Images/tiktok.png"
import Facebookicon from "../../Assets/Images/facebook.png"
import Intagramcon from "../../Assets/Images/intagram.png"
import { Link } from 'react-router-dom'
import "../../Styles/App.css"
import "../../Styles/Footer.css"


function Footer() {
    return (
        
        <div className="container_full bg-footer">
            <div className="container_center footer">
                <div className="footer-img">
                    <img src={Logo} alt='' />
                </div>
            
                <div className="footer-content">
                    <div className="footer-col">
                        <p>Về Chúng Tôi</p>
                        <Link to="/GT">Giới Thiệu</Link>
                        <Link to="">Tuyển Dụng</Link>
                        <Link to="">Đánh Giá</Link>
                        <Link to="">Tin Tức</Link>
                        <Link to="">Quà Tặng Doanh Nghiệp</Link>
                    </div>
                    <div className="footer-col">
                        <p>Hỗ Trợ</p>
                        <Link to="">Theo Dõi Đơn Hàng</Link>
                        <Link to="">Vận Chuyển</Link>
                        <Link to="">Trả Hàng</Link>
                        <Link to="">Liên Hệ Hỗ Trợ</Link>
                    </div>
                    <div className="footer-col">
                        <p>Câu Hỏi Cây Cảnh</p>
                        <Link to="">Mẹo Chăm Sóc Cây</Link>
                        <Link to="">Blog Về Cuộc Sống Xanh</Link>
                        <Link to="">Ứng Dụng Plantiquee</Link>
                    </div>
                </div>
            </div>
            <hr />
            <div className="container_center privacy-policy">
                <div className="security">
                    <Link to="">Điều Khoản</Link>
                    <Link to="">Chính Sách Bảo Mật</Link>
                </div>
                <div className="social-media">
                    <a href="https://www.facebook.com/profile.php?id=61573249155245&locale=vi_VN"><img src={Facebookicon} alt=""/></a>
                    <a href="https://www.instagram.com/plantiquee/"><img src={Intagramcon} alt=""/></a>
                    <a href="https://www.tiktok.com/@plantiquee?is_from_webapp=1&sender_device=pc"><img src={Tiktokicon} alt=""/></a>
                </div>
            </div>
        </div>
    );
};

export default Footer;