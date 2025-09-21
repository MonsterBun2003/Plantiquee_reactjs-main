import React from 'react';
import { Link } from 'react-router-dom';

import '../Styles/Product.css';
import '../Styles/ProductDetail.css';
import '../Styles/App.css';
import product from "../Components/data/product_detail.json"; 
import goiYSanPham from "../Components/data/gioiysp.json"; 

function ProductDetail() {
  const products = product[0];

  return (
    <div className="container-full">
      <div className="container-center">
        <div className="product_ct">
          <div className="product_ct_left">
            <div className="product_ct_left_img">
              <img
                src={`/img/sanpham/${products.MA_DM_con}/${products.Ten_Khoa_Hoc}/${products.HinhAnh}`}
                alt={products.TenSP}
              />
            </div>
          </div>
          <div className="product_ct_right">
            <div className="product_ct_right_content">
              <div className="product_ct_right_header">
                <p>{products.TenSP}</p>
                <p>{parseInt(products.DonGia).toLocaleString()} VND</p>
              </div>
              <div className="product_ct_right_mota">
                <p>{products.MoTa}</p>
              </div>
              <div className="product_ct_right_addtocart">
                <div className="product_ct_right_addtocart_number">
                  <button class="btn_addcart">-</button>
                  <span  id="soluong">1</span>
                  <button class="btn_addcart">+</button>
                </div>
                <div className="product_ct_right_addtocart_button">
                  <button id="addToCart">Thêm Vào Giỏ Hàng</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mô tả chi tiết */}
      <div className="container-full bg-mota">
        <div className="container-center">
          <div className="product_mota">
            <div className="product_mota_left">
              <div className="product_mota__header">
                <p>Mô Tả Sản Phẩm</p>
                <p>{products.MoTaChiTiet}</p>
                <hr />
                <p>Tên Khoa Học</p>
                <p>{products.Ten_Khoa_Hoc}</p>
                <p>Tên Thường Gọi</p>
                <p>{products.TenSP}</p>
              </div>
            </div>
            <div className="product_mota_right">
              <div className="product_mota_right_content">
                <img
                  src={`/img/sanpham/${products.MA_DM_con}/${products.Ten_Khoa_Hoc}/${products.HinhAnh}`}
                  alt={products.TenSP}
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Sản phẩm gợi ý */}
      <div className="container_center product">
        <div className="product-title">
          <p>Có Thể Bạn Sẽ Thích</p>
          <p><Link to="/CT">Xem Tất cả</Link></p>
        </div>
        <div className="product-list">
          <ul className="product-item">
            {goiYSanPham.map(sp => (
              <li className="product-item-col" key={sp.SanPham_id}>
                <div className={`product-item-col-img ${sp.TinhTrang}`}>
                  <Link to={`/CT/${sp.SanPham_id}`}>
                    <img
                      src={`/img/sanpham/${sp.MA_DM_con}/${sp.Ten_Khoa_Hoc}/${sp.HinhAnh}`}
                      alt={sp.TenSP}
                    />
                  </Link>
                  <button className="btnaddcart">Thêm Vào Giỏ Hàng</button>
                </div>
                <div className="product-item-col-information">
                  <div className="product-item-col-information-col-left">
                    <p>{sp.TenSP}</p>
                  </div>
                  <div className="product-item-col-information-col-right">
                    <p>{parseInt(sp.DonGia).toLocaleString()} VND</p>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

export default ProductDetail;
