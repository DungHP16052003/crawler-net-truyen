"use client"

import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import { toast } from "react-toastify"
import Sidebar from "../../component/SideBar/SideBar"
import "./LoginPage.scss"
import AuthService from "../../services/AuthService"

const LoginPage = () => {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  })
  const [isLoading, setIsLoading] = useState(false)
  const navigate = useNavigate()

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsLoading(true)

    // Basic validation
    if (!formData.email || !formData.password) {
      toast.error("Vui lòng điền đầy đủ thông tin")
      setIsLoading(false)
      return
    }

    try {
      // Simulate API call
const {data} = await AuthService.login({
  email: formData.email,
  password: formData.password
})
      // Mock successful login
      toast.success("Đăng nhập thành công!")
     const accessToken = data.access_token;
      const refreshToken = data.refresh_token;

      localStorage.setItem("token", accessToken);
      localStorage.setItem("refresh_token", refreshToken);
      navigate("/")
    } catch (error) {
      toast.error("Đăng nhập thất bại. Vui lòng thử lại!")
    } finally {
      setIsLoading(false)
    }
  }

  const handleGoogleLogin = () => {
    toast.info("Tính năng đăng nhập Google đang được phát triển")
  }

  return (
    <div className="login-page">
      <div className="login-container">
        <div className="login-content">
          <div className="main-content">
            <div className="breadcrumb">
              <Link to="/" className="breadcrumb-link">
                Trang chủ
              </Link>
              <span className="breadcrumb-separator">›</span>
              <span className="breadcrumb-current">Đăng nhập</span>
            </div>

            <div className="login-form-container">
              <h1 className="login-title">ĐĂNG NHẬP</h1>

              <form onSubmit={handleSubmit} className="login-form">
                <div className="form-group">
                  <label htmlFor="email">Email</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="Email"
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="password">Mật khẩu</label>
                  <input
                    type="password"
                    id="password"
                    name="password"
                    value={formData.password}
                    onChange={handleInputChange}
                    placeholder="Mật khẩu"
                    required
                  />
                </div>

                <div className="form-links">
                  <Link to="/forgot-password" className="forgot-password">
                    Quên mật khẩu
                  </Link>
                  <Link to="/register" className="register-link">
                    Đăng ký
                  </Link>
                </div>

                <button type="submit" className="login-btn" disabled={isLoading}>
                  {isLoading ? "Đang đăng nhập..." : "Đăng nhập"}
                </button>

                <button type="button" className="google-login-btn" onClick={handleGoogleLogin}>
                  <span className="google-icon">G</span>
                  Đăng nhập bằng Google
                </button>
              </form>
            </div>
          </div>

          <div className="sidebar-content">
            <Sidebar />
          </div>
        </div>
      </div>

      <footer className="login-footer">
        <div className="footer-content">
          <div className="footer-logo">
            <span className="logo-text">NetTruyen</span>
          </div>
          <div className="footer-links">
            <span>Giới thiệu | Liên hệ</span>
            <br />
            <span>Điều Khoản | Chính Sách Bảo Mật</span>
          </div>
          <div className="footer-contact">
            <p>Liên hệ đặt quảng cáo</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default LoginPage
