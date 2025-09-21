import React, { useState, useEffect } from 'react';
import axios from 'axios';  // Import axios
import "../Styles/Product.css";
import "../Styles/App.css";
// import "../Styles/Plant.css";
import { Link } from 'react-router-dom';
import products from "../Components/data/DC.json"; 
function Plant() {
    

    return (
        <div class="container_full">
            <div class="container_center">
        

            <div class="title_shop-product">
           
                <h2 class="title_shop-product_h2">TẤT CẢ LOẠI DỤNG CỤ </h2>
           
            </div>
            
            <div class="shop-product">
               
                
                <div class="shop-product-right">
                    <div class="shop-product-list">
                    {products.map((SP) => (
                        <div class="shop-product-item">
                            <div class="shop-product-item-col-img <?=$sp['TinhTrang']?>">
                            <Link to={`/CT/${SP.SanPham_id}`}>
                                <img src={`../../img/sanpham/${SP.MA_DM_con}/${SP.Ten_Khoa_Hoc}/${SP.HinhAnh}`} alt=""/>
                            </Link>
                               <button class="shop-btnaddcart">Thêm Vào Giõ Hàng</button> 
                            </div>
                            <div class="product-item-col-information">
                                <div class="product-item-col-information-col-left">
                                    <p>{SP.TenSP}</p>
                                </div>
                                <div class="product-item-col-information-col-right">
                                
                                    <p> VND</p>
                                </div>
                            </div>
                        </div>
                    ))}
                    </div>
                    

                </div>
            </div>
        </div>
    </div>
    );
}

export default Plant;
