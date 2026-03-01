"use client";

import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";
import { useAuth } from "../context/AuthContext";

const SignUp = () => {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [profileImage, setProfileImage] = useState(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleImageChange = (e) => {
    setProfileImage(e.target.files[0]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const formDataToSend = new FormData();
      formDataToSend.append("email", formData.email);
      formDataToSend.append("password", formData.password);
      if (profileImage) {
        formDataToSend.append("profileImage", profileImage);
      }

      const response = await axios.post(
        `${process.env.REACT_APP_API_URL}/auth/register`,
        formDataToSend,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

      login(response.data.token, response.data.user);
      toast.success("Registration successful!");
      navigate("/");
    } catch (error) {
      toast.error(error.response?.data?.message || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="min-vh-100 d-flex align-items-center"
      style={{
        background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
      }}
    >
      <div className="container py-5">
        <div className="row justify-content-center">
          <div className="col-11 col-sm-9 col-md-7 col-lg-5 col-xl-4">
            <div
              className="card border-0 shadow-lg"
              style={{ borderRadius: "20px" }}
            >
              <div className="card-body p-4 p-sm-5">
                <div className="text-center mb-4">
                  <div
                    className="d-inline-flex align-items-center justify-content-center rounded-circle mb-3"
                    style={{
                      width: "80px",
                      height: "80px",
                      backgroundColor: "#6366f1",
                    }}
                  >
                    <i className="bi bi-person-plus-fill text-white fs-2"></i>
                  </div>
                  <h2 className="fw-bold text-dark mb-2">Create Account</h2>
                  <p className="text-muted mb-0">
                    Join our blogging community today
                  </p>
                </div>

                <form onSubmit={handleSubmit}>
                  <div className="mb-3">
                    <label
                      htmlFor="email"
                      className="form-label fw-semibold text-dark"
                    >
                      <i
                        className="bi bi-envelope me-2"
                        style={{ color: "#6366f1" }}
                      ></i>
                      Email Address
                    </label>
                    <input
                      type="email"
                      className="form-control form-control-lg border-0 shadow-sm"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="Enter your email"
                      required
                      style={{
                        borderRadius: "12px",
                        backgroundColor: "#f8fafc",
                      }}
                    />
                  </div>

                  <div className="mb-3">
                    <label
                      htmlFor="password"
                      className="form-label fw-semibold text-dark"
                    >
                      <i
                        className="bi bi-lock me-2"
                        style={{ color: "#6366f1" }}
                      ></i>
                      Password
                    </label>
                    <input
                      type="password"
                      className="form-control form-control-lg border-0 shadow-sm"
                      id="password"
                      name="password"
                      value={formData.password}
                      onChange={handleChange}
                      placeholder="Create a password (min 6 characters)"
                      required
                      minLength="6"
                      style={{
                        borderRadius: "12px",
                        backgroundColor: "#f8fafc",
                      }}
                    />
                  </div>

                  <div className="mb-4">
                    <label
                      htmlFor="profileImage"
                      className="form-label fw-semibold text-dark"
                    >
                      <i
                        className="bi bi-image me-2"
                        style={{ color: "#6366f1" }}
                      ></i>
                      Profile Image (Optional)
                    </label>
                    <input
                      type="file"
                      className="form-control border-0 shadow-sm"
                      id="profileImage"
                      accept="image/*"
                      onChange={handleImageChange}
                      style={{
                        borderRadius: "12px",
                        backgroundColor: "#f8fafc",
                      }}
                    />
                  </div>

                  <button
                    type="submit"
                    className="btn btn-lg w-100 text-white fw-semibold mb-3 border-0 shadow-sm"
                    disabled={loading}
                    style={{
                      backgroundColor: "#6366f1",
                      borderRadius: "12px",
                      transition: "all 0.3s ease",
                    }}
                    onMouseOver={(e) =>
                      (e.target.style.backgroundColor = "#5855eb")
                    }
                    onMouseOut={(e) =>
                      (e.target.style.backgroundColor = "#6366f1")
                    }
                  >
                    {loading ? (
                      <>
                        <span
                          className="spinner-border spinner-border-sm me-2"
                          role="status"
                        ></span>
                        Creating Account...
                      </>
                    ) : (
                      <>
                        <i className="bi bi-check-circle me-2"></i>
                        Create Account
                      </>
                    )}
                  </button>
                </form>

                <div className="text-center">
                  <p className="mb-0 text-muted">
                    Already have an account?{" "}
                    <Link
                      to="/login"
                      className="text-decoration-none fw-semibold"
                      style={{ color: "#6366f1" }}
                    >
                      Sign in here
                    </Link>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignUp;
