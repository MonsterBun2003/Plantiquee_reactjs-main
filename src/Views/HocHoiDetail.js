import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom"; // hoặc dùng URLSearchParams nếu không xài react-router
import "../Styles/HocHoi.css";
import "../Styles/App.css";
import tinTuc from "../Components/data/TTdetail.json"; 
const ChiTietTinTuc = () => {
   const tinTucs = tinTuc[0];

  


  return (
    <main>
      <div className="container_full bg_hochoi">
        <div className="container_center hochoi_CT">
          <h1>{tinTuc.Tieu_De}</h1>

          <img
            src={`../img/tintuc/${tinTucs.Hinh_Anh}`}
            className="hinhanh_tieude_tintuc"
            alt=""
          />

          <section className="section">
            {tinTucs.Noi_Dung.split("\n").map((line, index) => (
              <p key={index}>{line}</p>
            ))}
          </section>

          
        </div>
      </div>
    </main>
  );
};

export default ChiTietTinTuc;
