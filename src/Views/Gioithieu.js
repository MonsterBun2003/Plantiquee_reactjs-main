import React from "react";
import "../Styles/about.css";
import "../Styles/App.css"; // Đảm bảo file CSS đã được import đúng


const AboutPage = () => {
  return (
    <main>
      {/* Banner */}
      <div className="container-full banner">
        <div className="banner-img">
          <img src={`img/banner.jpg`} alt="Banner" width="100%" />
          <div className="baner-img-content">
            <p style={{ fontSize: "2rem", color: "var(--bgnav-color)" }}>CHÚNG TÔI ĐẾN TỪ</p>
            <p style={{ fontSize: "2.5rem", color: "var(--bgnav-color)" }}>
              NĂM THẾ HỆ NGƯỜI TRỒNG CÂY TRONG NHÀ KÍNH
            </p>
          </div>
        </div>
      </div>

      {/* Section 1 */}
      <div className="container-full">
        <div className="container-center">
          <section className="gioi-thieu hien-ra-dl">
            <div className="container_one">
              <div className="cot-trai"></div>
              <div className="cot-phai">
                <h2 style={{ textAlign: "center" }}>Chúng tôi tin tưởng</h2>
                <p style={{ textAlign: "center" }}>Mọi người nên sống xanh hơn một chút.</p>
                <p style={{ textAlign: "center" }}>
                  Hoa cảnh quan ở đây để giúp củng cố mối quan hệ của chúng ta với thực vật. Chúng tôi làm cho việc mua cây kiến ​​trở nên dễ dàng bằng cách cung cấp cây khỏe mạnh, sẵn sàng để phát triển đến tận cửa nhà bạn và sắp xếp cho bạn với những mẹo và thủ thuật bạn cần để giúp cây trồng của chúng ta phát triển mạnh. Cây trồng làm cho cuộc sống tốt đẹp hơn. Chúng tôi làm cho cây kiến dễ dàng hơn.
                </p>
              </div>
            </div>
          </section>
        </div>
      </div>

      {/* Section 2 */}
      <div className="container-full">
        <div className="container-center">
          <section className="gioi-thieu hien-ra-dl">
            <div className="container_two">
              <div className="cot-trai">
                <img src={`img/about1.jpg`} alt="Ảnh 1" className="anh" />
              </div>
              <div className="cot-phai">
                <h2>Chúng ta đã quay trở lại</h2>
                <p>
                  Chúng tôi xuất thân từ năm thế hệ trồng cây trong nhà kính và là những người tiên phong trong ngành công nghiệp hoa, và nguồn gốc của chúng tôi bắt nguồn từ tổ tiên là những người tiên phong trong ngành làm vườn của Hà Lan.
                </p>
                <p>
                  Người sáng lập của chúng tôi, Justin Mast, lớn lên trong quá trình học tập tại nhà kính của cha mẹ mình trong khi họ xây dựng doanh nghiệp cung cấp cây non cho các nhà kính trên khắp Hoa Kỳ...
                </p>
                <p>
                  Justin đã sử dụng kiến ​​thức và kinh nghiệm có được từ công việc kinh doanh của gia đình và kết hợp với niềm đam mê cây trồng để giao cây trồng sẵn đến tận nhà bạn từ nhà kính.
                </p>
              </div>
            </div>
          </section>
        </div>
      </div>

      {/* Section 3 */}
      <div className="container-full">
        <div className="container-center">
          <section className="gioi-thieu hien-ra-dl">
            <div className="container_two">
              <div className="cot-trai_three">
                <img src={`img/about2.png`} alt="Ảnh 2" className="anh" />
              </div>
              <div className="cot-phai_three">
                <h2>Trực tiếp từ nhà kính</h2>
                <p>
                  Khi bạn mua một cây cảnh trong nhà từ một cửa hàng bán hộp hoặc vườn ươm, cây có thể mất trung bình bốn tuần để vận chuyển từ nhà kính đến một nhà kho có gió lùa...
                </p>
              </div>
            </div>
          </section>
        </div>
      </div>

      {/* Section 4 */}
      <div className="container-full">
        <div className="container-center">
          <section className="gioi-thieu hien-ra-dl">
            <div className="container_two">
              <div className="cot-trai">
                <img src={`img/about3.jpg`} alt="Ảnh 3" className="anh" />
              </div>
              <div className="cot-phai">
                <h2>Giao hàng đến tận cửa nhà bạn</h2>
                <p>
                  Cây của chúng tôi được vận chuyển cẩn thận và có kinh nghiệm. Chúng tôi đã học được cách giữ cây ở nhiệt độ phù hợp, bảo vệ rễ cây và giữ cho cây khỏe mạnh trong khi vận chuyển...
                </p>
              </div>
            </div>
          </section>
        </div>
      </div>

      {/* Section 5 */}
      <div className="container-full">
        <div className="container-center">
          <section className="gioi-thieu hien-ra-dl">
            <div className="container_two">
              <div className="cot-trai_three">
                <img src={`img/about4.png`} alt="Ảnh 4" className="anh" />
              </div>
              <div className="cot-phai_three">
                <h2>Tất cả các hướng dẫn</h2>
                <p>
                  Chuyên môn của chúng tôi không dừng lại khi cây của bạn rời khỏi nhà kính. Chúng tôi ở đây để giúp bạn giải đáp mọi thắc mắc về cách chăm sóc cây...
                </p>
              </div>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
};

export default AboutPage;
