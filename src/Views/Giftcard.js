import React, { useState } from "react";
import "../Styles/giftcard.css";
import "../Styles/App.css";
const amounts = ["250.000₫", "500.000₫", "750.000₫", "1.000.000₫"];
const designs = [
  { src: "img/gift/1.jpg", alt: "Sinh nhật" },
  { src: "img/gift/2.jpg", alt: "Cảm ơn" },
  { src: "img/gift/3.jpg", alt: "Nghĩ về bạn" },
  { src: "img/gift/4.jpg", alt: "Bạn làm được mà" },
  { src: "img/gift/5.jpg", alt: "Bạn làm được mà" },
  { src: "img/gift/6.jpg", alt: "Bạn làm được mà" },
];

const GiftCardForm = () => {
  const [selectedAmount, setSelectedAmount] = useState(amounts[0]);
  const [selectedDesign, setSelectedDesign] = useState(designs[0].src);
  const [formData, setFormData] = useState({
    email: "",
    recipientName: "",
    senderName: "",
    message: "",
    sendDate: "",
  });

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = () => {
    console.log("Dữ liệu gửi:", {
      amount: selectedAmount,
      design: selectedDesign,
      ...formData,
    });
    alert("Thẻ quà tặng đã được gửi!");
  };

  return (
    <main>
      <div className="container-full">
        <div className="container-center">
          <div className="container giftcard-container">
            <div className="left-column">
              <h1>Gửi Thẻ Quà Tặng</h1>
              <p>
                Hãy gửi món quà xanh đến người thân yêu. Chọn mệnh giá và thiết
                kế để tặng họ một thẻ quà kỹ thuật số.
              </p>

              <div className="form-group">
                <label>Chọn mệnh giá</label>
                <div className="amount-options">
                  {amounts.map((amt) => (
                    <div
                      key={amt}
                      className={`amount-btn ${
                        selectedAmount === amt ? "active" : ""
                      }`}
                      onClick={() => setSelectedAmount(amt)}
                    >
                      {amt}
                    </div>
                  ))}
                </div>
              </div>

              <div className="card-designs">
                <p>Chọn mẫu thiết kế</p>
                <div className="design-options">
                  {designs.map((d, index) => (
                    <img
                      key={index}
                      src={d.src}
                      alt={d.alt}
                      className={`design-img ${
                        selectedDesign === d.src ? "active" : ""
                      }`}
                      onClick={() => setSelectedDesign(d.src)}
                    />
                  ))}
                </div>
              </div>

              <div className="form-group">
                <label>Gửi đến (email người nhận)</label>
                <input
                  type="email"
                  name="email"
                  placeholder="nhapemail@gmail.com"
                  value={formData.email}
                  onChange={handleInputChange}
                />
              </div>

              <div className="form-group">
                <label>Tên người nhận</label>
                <input
                  type="text"
                  name="recipientName"
                  placeholder="Nguyễn Văn A"
                  value={formData.recipientName}
                  onChange={handleInputChange}
                />
              </div>

              <div className="form-group">
                <label>Tên người gửi</label>
                <input
                  type="text"
                  name="senderName"
                  placeholder="Bạn của bạn"
                  value={formData.senderName}
                  onChange={handleInputChange}
                />
              </div>

              <div className="form-group">
                <label>Lời nhắn (tùy chọn)</label>
                <textarea
                  name="message"
                  placeholder="Chúc bạn luôn vui vẻ và hạnh phúc!"
                  value={formData.message}
                  onChange={handleInputChange}
                ></textarea>
              </div>

              <div className="form-group">
                <label>Ngày gửi</label>
                <input
                  type="date"
                  name="sendDate"
                  value={formData.sendDate}
                  onChange={handleInputChange}
                />
              </div>

              <button className="send-btn" onClick={handleSubmit}>
                Gửi Thẻ Quà Tặng
              </button>
            </div>

            <div className="right-column">
              <img
                id="preview-img"
                src={selectedDesign}
                alt="Gift Card Preview"
              />
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};

export default GiftCardForm;
