import React, { useEffect, useState } from "react";
import axios from "axios";
import "../Styles/HocHoi.css";
import "../Styles/App.css";
import { Link } from "react-router-dom";
import tintucs from "../Components/data/TT.json"; 
const TintucList = () => {
  return (
    <main>
      <div className="container-full bg-hochoi">
        <div className="container-center">
          <section className="blog-grid">
            {tintucs.map((tt) => {
              const hinhanh = tt.Hinh_Anh.split(",");
              return (
                <Link to={`/HH/${tt.Tintuc_id}`}>
                  <div className="blog-item">
                    <img src={`img/tintuc/${hinhanh[0]}`} alt="" />
                    <p className="category">{tt.Tieu_De}</p>
                  </div>
                </Link>
              );
            })}
          </section>
        </div>
      </div>
    </main>
  );
};

export default TintucList;
