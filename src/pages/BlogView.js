"use client";

import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";
import CommentSection from "../components/CommentSection";

const BlogView = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [blog, setBlog] = useState(null);
  const [loading, setLoading] = useState(true);
  const [currentUser, setCurrentUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    fetchBlog();
    fetchCurrentUser();
  }, [id]);

  const fetchCurrentUser = async () => {
    try {
      const token = localStorage.getItem("token");
      if (token) {
        const response = await axios.get(
          `${process.env.REACT_APP_API_URL}/auth/profile`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );
        setCurrentUser(response.data);
        setIsAuthenticated(true);
      }
    } catch (error) {
      setIsAuthenticated(false);
    }
  };

  const fetchBlog = async () => {
    try {
      const response = await axios.get(
        `${process.env.REACT_APP_API_URL}/blogs/${id}`
      );
      setBlog(response.data);
    } catch (error) {
      toast.error("Failed to fetch blog");
      navigate("/");
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="container py-5">
        <div
          className="d-flex justify-content-center align-items-center"
          style={{ minHeight: "300px" }}
        >
          <div className="text-center">
            <div
              className="spinner-border mb-3"
              role="status"
              style={{ width: "3rem", height: "3rem", color: "#6366f1" }}
            >
              <span className="visually-hidden">Loading...</span>
            </div>
            <p className="text-muted">Loading blog post...</p>
          </div>
        </div>
      </div>
    );
  }

  if (!blog) {
    return (
      <div className="container py-5">
        <div className="row justify-content-center">
          <div className="col-md-8">
            <div
              className="card border-0 shadow-sm text-center"
              style={{ borderRadius: "16px" }}
            >
              <div className="card-body py-5">
                <div className="mb-3">
                  <i
                    className="bi bi-exclamation-triangle display-4"
                    style={{ color: "#fbbf24" }}
                  ></i>
                </div>
                <h4 className="text-dark mb-3">Blog Not Found</h4>
                <p className="text-muted mb-4">
                  The blog post you're looking for doesn't exist or has been
                  removed.
                </p>
                <button
                  className="btn text-white fw-semibold"
                  onClick={() => navigate("/")}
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
                  <i className="bi bi-arrow-left me-2"></i>
                  Back to Dashboard
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container py-4">
      <div className="row justify-content-center">
        <div className="col-lg-10">
          <button
            className="btn btn-outline-secondary mb-4 border-0 shadow-sm"
            onClick={() => navigate("/")}
            style={{ borderRadius: "12px" }}
          >
            <i className="bi bi-arrow-left me-2"></i>
            Back to Dashboard
          </button>

          <article
            className="card border-0 shadow-sm"
            style={{ borderRadius: "20px" }}
          >
            <div className="position-relative">
              <img
                src={blog.image || "/placeholder.svg"}
                alt={blog.title}
                className="card-img-top"
                style={{
                  height: "400px",
                  objectFit: "cover",
                  borderRadius: "20px 20px 0 0",
                }}
              />
              <div
                className="position-absolute bottom-0 start-0 end-0 p-4"
                style={{
                  background: "linear-gradient(transparent, rgba(0,0,0,0.7))",
                }}
              >
                <h1 className="text-white fw-bold mb-2">{blog.title}</h1>
                <div className="d-flex align-items-center text-white">
                  <i className="bi bi-person-circle me-2"></i>
                  <span className="me-3">By {blog.author.email}</span>
                  <i className="bi bi-calendar3 me-2"></i>
                  <span>{new Date(blog.createdAt).toLocaleDateString()}</span>
                </div>
              </div>
            </div>

            <div className="card-body p-4 p-md-5">
              <div className="fs-6 lh-lg text-dark">
                {blog.description.split("\n").map((paragraph, index) => (
                  <p
                    key={index}
                    className="mb-4"
                    style={{ textAlign: "justify", lineHeight: "1.8" }}
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>

            <div
              className="card-footer border-0 py-4"
              style={{
                backgroundColor: "#f8fafc",
                borderRadius: "0 0 20px 20px",
              }}
            >
              <div className="row align-items-center">
                <div className="col-md-6">
                  <div className="d-flex align-items-center">
                    <div
                      className="rounded-circle me-3 d-flex align-items-center justify-content-center"
                      style={{
                        width: "50px",
                        height: "50px",
                        backgroundColor: "#6366f1",
                      }}
                    >
                      <i className="bi bi-person-fill text-white fs-5"></i>
                    </div>
                    <div>
                      <div className="fw-semibold text-dark">Author</div>
                      <div className="small text-muted">
                        {blog.author.email}
                      </div>
                    </div>
                  </div>
                </div>
                <div className="col-md-6 text-md-end mt-3 mt-md-0">
                  <div className="d-flex align-items-center justify-content-md-end">
                    <div
                      className="rounded-circle me-3 d-flex align-items-center justify-content-center"
                      style={{
                        width: "50px",
                        height: "50px",
                        backgroundColor: "#6366f1",
                      }}
                    >
                      <i className="bi bi-calendar3 text-white"></i>
                    </div>
                    <div>
                      <div className="fw-semibold text-dark">Published</div>
                      <div className="small text-muted">
                        {new Date(blog.createdAt).toLocaleDateString()}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-4 p-md-5">
              <CommentSection
                blogId={id}
                currentUserId={currentUser?._id}
                isAuthenticated={isAuthenticated}
              />
            </div>
          </article>
        </div>
      </div>
    </div>
  );
};

export default BlogView;
