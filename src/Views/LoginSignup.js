import React, { useState } from 'react';
import "../Styles/LoginSignup.css";

function LoginSignup() {
    // Tạo state để lưu trạng thái của form (Đăng nhập hoặc Đăng ký)
    const [isLogin, setIsLogin] = useState(true);

    // Hàm toggle để chuyển đổi giữa đăng nhập và đăng ký
    const toggleForm = (formType) => {
        setIsLogin(formType === 'login');
    };

    return (
        <div className="container-full bg-login">
            <div className="container-center login">
                <div className="header-login">
                    <p 
                        className={isLogin ? "active" : ""}
                        onClick={() => toggleForm('login')}
                    >
                        ĐĂNG NHẬP
                    </p>
                    <p 
                        className={!isLogin ? "active" : ""}
                        onClick={() => toggleForm('signup')}
                    >
                        ĐĂNG KÝ
                    </p>
                </div>

                <div className="main-login">
                    {isLogin ? (
                        <div className="main_login-DN">
                            <form action="" method="post">
                                <table className="tb_DN">
                                    <tr>
                                        <td><p className="title-tb">Tên Đăng Nhập:</p></td>
                                    </tr>
                                    <tr>
                                        <td>
                                            <input className="input-tb" type="text" name="Username" placeholder="Tên Đăng Nhập" />
                                        </td>
                                    </tr>
                                    <tr>
                                        <td><p className="title-tb">MẬT KHẨU:</p></td>
                                    </tr>
                                    <tr>
                                        <td>
                                            <input className="input-tb" type="password" name="Password" placeholder="Mật Khẩu" />
                                        </td>
                                    </tr>
                                    <tr>
                                        <td><button type="submit" name="submit" className="btn-login">ĐĂNG NHẬP</button></td>
                                    </tr>
                                </table>
                            </form>
                        </div>
                    ) : (
                        <div className="main-login-DK">
                            <form action="" method="POST">
                                <table className="tb_DN">
                                    <tr>
                                        <td><p className="title-tb">Tên Đăng Nhập:</p></td>
                                    </tr>
                                    <tr>
                                        <td><input className="input-tb" type="text" name="username" placeholder="Tên Đăng Nhập"/></td>
                                    </tr>
                                    <tr>
                                        <td><p className="title-tb">HỌ VÀ TÊN:</p></td>
                                    </tr>
                                    <tr>
                                        <td><input className="input-tb" type="text" name="fullname" placeholder="Họ và Tên"/></td>
                                    </tr>
                                    
                                    <tr>
                                        <td><p className="title-tb">EMAIL:</p></td>
                                    </tr>
                                    <tr>
                                        <td><input className="input-tb" type="text" name="email" placeholder="Email"/></td>
                                    </tr>
                                    <tr>
                                        <td><p className="error"></p></td>
                                    </tr>
                                    <tr>
                                        <td><p className="title-tb">MẬT KHẨU:</p></td>
                                    </tr>
                                    <tr>
                                        <td><input className="input-tb" type="password" name="password" placeholder="Mật khẩu"/></td>
                                    </tr>
                                    <tr>
                                        <td><p className="error"></p>
                                        </td>
                                    </tr>
                                    <tr>
                                        <td><p className="title-tb">NHẬP LẠI MẬT KHẨU:</p></td>
                                    </tr>
                                    <tr>
                                        <td><input className="input-tb" type="password" name="passwordrepeat" placeholder="Nhập lại mật khẩu"/></td>
                                    </tr>
                                    <tr>
                                        <td><p className="error"></p>
                                        </td>
                                    </tr>
                                    <tr>
                                        <td><button type="submit" name="submitdk" className="btn-login">ĐĂNG KÝ</button></td>
                                    </tr>
                                </table>
                            </form>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

export default LoginSignup;
