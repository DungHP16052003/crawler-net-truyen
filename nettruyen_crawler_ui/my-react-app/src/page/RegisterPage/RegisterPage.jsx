"use client"

import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import { toast } from "react-toastify"
import Sidebar from "../../component/SideBar/SideBar"
import Header from "../../component/header/header"
import "./RegisterPage.scss"
import AuthService from "../../services/AuthService"

const RegisterPage = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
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

  const validateForm = () => {
    if (!formData.name.trim()) {
      toast.error("Vui lòng nhập tên")
      return false
    }
    if (!formData.email.trim()) {
      toast.error("Vui lòng nhập email")
      return false
    }
    if (!/\S+@\S+\.\S+/.test(formData.email)) {
      toast.error("Email không hợp lệ")
      return false
    }
    if (formData.password.length < 6) {
      toast.error("Mật khẩu phải có ít nhất 6 ký tự")
      return false
    }
    if (formData.password !== formData.confirmPassword) {
      toast.error("Mật khẩu xác nhận không khớp")
      return false
    }
    return true
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!validateForm()) return

    setIsLoading(true)

    try {
      // Simulate API call
      const { email, password, name, ...form } = formData;

      const data = {
        email,
        password,
        name,
      }

      await AuthService.register(data)

      // Mock successful registration
      toast.success("Đăng ký thành công! Vui lòng đăng nhập.")
      navigate("/login")
    } catch (error) {
      toast.error("Đăng ký thất bại. Vui lòng thử lại!")
    } finally {
      setIsLoading(false)
    }
  }

  const handleGoogleRegister = () => {
    toast.info("Tính năng đăng ký Google đang được phát triển")
  }

  return (
    <div className="register-page">
      <div className="register-container">
        <div className="register-content">
          <div className="main-content">
            <div className="breadcrumb">
              <Link to="/" className="breadcrumb-link">
                Trang chủ
              </Link>
              <span className="breadcrumb-separator">›</span>
              <span className="breadcrumb-current">Đăng ký</span>
            </div>

            <div className="register-form-container">
              <h1 className="register-title">ĐĂNG KÝ</h1>

              <form onSubmit={handleSubmit} className="register-form">
                <div className="form-group">
                  <label htmlFor="name">Name</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="Name"
                    required
                  />
                </div>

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

                <div className="form-group">
                  <label htmlFor="confirmPassword">Xác nhận mật khẩu</label>
                  <input
                    type="password"
                    id="confirmPassword"
                    name="confirmPassword"
                    value={formData.confirmPassword}
                    onChange={handleInputChange}
                    placeholder="Xác nhận mật khẩu"
                    required
                  />
                </div>

                <div className="form-links">
                  <Link to="/login" className="login-link">
                    Đăng nhập
                  </Link>
                </div>

                <button type="submit" className="register-btn" disabled={isLoading}>
                  {isLoading ? "Đang đăng ký..." : "Đăng ký"}
                </button>

                <button type="button" className="google-register-btn" onClick={handleGoogleRegister}>
                  <span className="google-icon">G</span>
                  Đăng ký bằng tài khoản Google
                </button>
              </form>
            </div>
          </div>

          <div className="sidebar-content">
            <Sidebar />
          </div>
        </div>
      </div>
    </div>
  )
}

export default RegisterPage
