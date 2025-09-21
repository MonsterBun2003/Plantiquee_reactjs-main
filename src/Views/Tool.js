import React from 'react';
import "../Styles/Product.css";


function Tool() {
    return (
        <div className="container_full">
        <div className="container_center">
            
            <div className="title_shop-product">
                <h2 className="title_shop-product_h2">Dụng Cụ</h2>
            </div>
            
            <div className="shop-product">
                <div className="shop-product-left">
                    
                    

                <div className="shop-product-left">
                    <div className="shop-product-section">
                        <div className="header-shop-product">Loại Cây</div>
                        <div className="shop-product-content">
                            
                            <label>
                                <input type="checkbox" className="LocLoai" value=""/>
                                <span className="btn-shop-product"></span>
                            </label>
                            
                        </div>
                    </div>
                </div>
                </div>
                
                <div className="shop-product-right">
                
                    <div className="phantrang">
                       
                    </div>

                </div>
            </div>
        </div>
    </div>
    );
};

export default Tool;