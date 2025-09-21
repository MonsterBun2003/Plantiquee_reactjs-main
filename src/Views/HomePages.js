import React from 'react';
import "../Styles/Variables.css";
import "../Styles/HomePage.css";
import Banner from "../Assets/Images/banner1.jpg";
import { Link } from "react-router-dom";
import HMVproducts from "../Components/data/DC.json"; 
import BCNProducts from "../Components/data/DC.json"; 
import giftProducts from "../Components/data/DC.json"; 
function HomePages() {
  
  return (
    <main className="main">
      {/* Banner */}
      <div className='container_full banner'>
        <img src={Banner} alt="Banner" />
        <div className="Overlay"></div>
        <div className="content_banner">
          <p>THÊM CÂY XANH THÊM BÌNH YÊN</p>
          <p>MỘT CHẬU CÂY NHỎ CÓ THỂ THAY ĐỔI MOOD CỦA BẠN</p>
          <Link to="/CT"><button>Cây Trồng</button></Link>
        </div>
      </div>

      {/* Hàng mới về */}
      <div className="container_center product hien-ra-dl">
        <div className="product-title">
          <p>Hàng Mới Về</p>
          <p><Link to="/CT">Xem Tất cả</Link></p>
        </div>
        <div className="product-list">
          <ul className="product-item">
            {HMVproducts.map((SP) => (
              <li key={SP.Id} className="product-item-col">
                <div className="product-item-col-img available">
                  <Link to={`/CT/72`}>
                    <img src={`img/sanpham/${SP.MA_DM_con}/${SP.Ten_Khoa_Hoc}/${SP.HinhAnh}`} alt={SP.TenSP} />
                  </Link>
                  <button className="btnaddcart">Thêm Vào Giỏ Hàng</button>
                </div>
                <div className="product-item-col-information">
                  <div className="product-item-col-information-col-left">
                    <p>{SP.TenSP}</p>
                  </div>
                  <div className="product-item-col-information-col-right">
                    <p>{SP.DonGia.toLocaleString("vi-VN", { style: "currency", currency: "VND" })}</p>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* dụng cụ */}
      <div className="container_center product hien-ra-dl">
        <div className="product-title">
          <p>DỤNG CỤ</p>
          <p><Link to="/DC">Xem Tất cả</Link></p>
        </div>
        <div className="product-list">
          <ul className="product-item">
            {BCNProducts.map((SP) => (
              <li key={SP.Id} className="product-item-col">
                <div className="product-item-col-img available">
                  <Link to={`/CT/72`}>
                    <img src={`img/sanpham/${SP.MA_DM_con}/${SP.Ten_Khoa_Hoc}/${SP.HinhAnh}`} alt={SP.TenSP} />
                  </Link>
                  <button className="btnaddcart">Thêm Vào Giỏ Hàng</button>
                </div>
                <div className="product-item-col-information">
                  <div className="product-item-col-information-col-left">
                    <p>{SP.TenSP}</p>
                  </div>
                  <div className="product-item-col-information-col-right">
                    <p>{SP.DonGia.toLocaleString("vi-VN", { style: "currency", currency: "VND" })}</p>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Quà Tặng */}
      <div className="container_center product hien-ra-dl">
        <div className="product-title">
          <p>Quà Tặng</p>
          <p><Link to="/QT">Xem Tất cả</Link></p>
        </div>
        <div className="product-list">
          <ul className="product-item">
            {giftProducts.map((SP) => (
              <li key={SP.Id} className="product-item-col">
                <div className="product-item-col-img available">
                  <Link to={`/CT/${SP.SanPham_id}`}>
                    <img src={`img/sanpham/${SP.MA_DM_con}/${SP.Ten_Khoa_Hoc}/${SP.HinhAnh}`} alt={SP.TenSP} />
                  </Link>
                  <button className="btnaddcart">Thêm Vào Giỏ Hàng</button>
                </div>
                <div className="product-item-col-information">
                  <div className="product-item-col-information-col-left">
                    <p>{SP.TenSP}</p>
                  </div>
                  <div className="product-item-col-information-col-right">
                    <p>{SP.DonGia.toLocaleString("vi-VN", { style: "currency", currency: "VND" })}</p>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Chat Section */}
      <div className="container_full bg-chat">
        <div className="container_center">
          <div className="chat-user">
            <div className="chat-user-content">
              <p>Chúng tôi ở đây để giúp bạn dễ dàng hơn</p>
              <p>Liên hệ với các chuyên gia cây trồng của chúng tôi để nhận hướng dẫn chăm sóc cây cá nhân hóa.</p>
              <p><button id="chat-btn-1">Chat Với Chúng Tôi</button></p>
            </div>
            <div className="chat-user-img">
              <img src="/img/chat.jpg" alt="Chat Support" />
            </div>
          </div>
        </div>
      </div>

      {/* Gift Section */}
      <div className="container_full bg-gift">
        <div className="container_center">
          <div className="gift">
            <div className="gift-img">
              <img src="/img/gifts.jpg" alt="Gift" />
            </div>
            <div className="gift-content">
              <p>Một Món Quà Bền Lâu</p>
              <p>Plantiquee là món quà hoàn hảo giúp thắp sáng mọi ngôi nhà với vẻ đẹp của thiên nhiên.</p>
              <p className="hide-mobi"><Link to="/QT">Quà Tặng</Link></p>
            </div>
          </div>
        </div>
      </div>

      {/* Trademark Section */}
      <div className="container_full bg_trademark">
        <div className="container_center trademark">
        <div class="trademark-row">
              <img src="/img/trademark-1.png" alt=""/>
              <img src="/img/trademark-2.png" alt=""/>
              <img src="/img/trademark-3.png" alt=""/>
              <img src="/img/trademark-4.png" alt=""/>
            </div>
            <div class="trademark-row hide-mobi">
              <img src="/img/trademark-5.png" alt=""/>
              <img src="/img/trademark-6.png" alt=""/>
              <img src="/img/trademark-7.png" alt=""/>
              <img src="/img/trademark-8.png" alt=""/>
            </div>
        </div>
      </div>
    </main>
  );
}

export default HomePages;
