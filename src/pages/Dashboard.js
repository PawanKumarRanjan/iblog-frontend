"use client";

import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";
import { useAuth } from "../context/AuthContext";
import BlogForm from "../components/BlogForm";

const Dashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [blogs, setBlogs] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editingBlog, setEditingBlog] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchBlogs();
  }, []);

  const fetchBlogs = async () => {
    try {
      const response = await axios.get(
        `${process.env.REACT_APP_API_URL}/blogs`
      );
      setBlogs(response.data);
    } catch (error) {
      toast.error("Failed to fetch blogs");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this blog?")) {
      try {
        await axios.delete(`${process.env.REACT_APP_API_URL}/blogs/${id}`);
        setBlogs(blogs.filter((blog) => blog._id !== id));
        toast.success("Blog deleted successfully");
      } catch (error) {
        toast.error("Failed to delete blog");
      }
    }
  };

  const handleEdit = (blog) => {
    setEditingBlog(blog);
    setShowForm(true);
  };

  const handleFormClose = () => {
    setShowForm(false);
    setEditingBlog(null);
    fetchBlogs();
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
            <p className="text-muted">Loading explore feed...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container py-4">
      <div className="row g-4">
        {/* Blog Section */}
        <div className="col-lg-9 order-2 order-lg-1">
          <div className="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-3">
            <div>
              <h2 className="mb-1 fw-bold text-dark">
                <i
                  className="bi bi-compass me-2"
                  style={{ color: "#6366f1" }}
                ></i>
                Explore Blogs
              </h2>
              <p className="text-muted mb-0 small">
                Discover latest stories from our community
              </p>
            </div>
            {user && (
              <button
                className="btn text-white fw-semibold shadow-sm"
                onClick={() => setShowForm(true)}
                style={{
                  backgroundColor: "#6366f1",
                  borderRadius: "12px",
                  transition: "all 0.3s ease",
                }}
                onMouseOver={(e) => (e.target.style.backgroundColor = "#5855eb")}
                onMouseOut={(e) => (e.target.style.backgroundColor = "#6366f1")}
              >
                <i className="bi bi-plus-circle me-2"></i>
                New Blog
              </button>
            )}
          </div>

          {blogs.length === 0 ? (
            <div
              className="card border-0 shadow-sm"
              style={{ borderRadius: "16px" }}
            >
              <div className="card-body text-center py-5">
                <div className="mb-4">
                  <i className="bi bi-journal-plus display-1 text-muted"></i>
                </div>
                <h4 className="text-dark mb-3">No blogs found</h4>
                <p className="text-muted mb-4">
                  Be the first one to share a story with our community!
                </p>
                {user ? (
                  <button
                    className="btn text-white fw-semibold"
                    onClick={() => setShowForm(true)}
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
                    <i className="bi bi-plus-circle me-2"></i>
                    Create Your First Blog
                  </button>
                ) : (
                  <Link
                    to="/login"
                    className="btn text-white fw-semibold"
                    style={{
                      backgroundColor: "#6366f1",
                      borderRadius: "12px",
                      textDecoration: "none",
                    }}
                  >
                    <i className="bi bi-box-arrow-in-right me-2"></i>
                    Login to Create Blog
                  </Link>
                )}
              </div>
            </div>
          ) : (
            <>
              {/* Desktop/Tablet Table View */}
              <div
                className="card border-0 shadow-sm d-none d-md-block"
                style={{ borderRadius: "16px" }}
              >
                <div
                  className="card-header border-0 py-3"
                  style={{
                    backgroundColor: "#f8fafc",
                    borderRadius: "16px 16px 0 0",
                  }}
                >
                  <h6 className="mb-0 text-dark fw-semibold">
                    <i
                      className="bi bi-list-ul me-2"
                      style={{ color: "#6366f1" }}
                    ></i>
                    Blog Posts ({blogs.length})
                  </h6>
                </div>
                <div className="table-responsive">
                  <table className="table table-hover mb-0">
                    <thead style={{ backgroundColor: "#f8fafc" }}>
                      <tr>
                        <th
                          scope="col"
                          className="border-0 fw-semibold text-muted small"
                        >
                          IMAGE
                        </th>
                        <th
                          scope="col"
                          className="border-0 fw-semibold text-muted small"
                        >
                          TITLE
                        </th>
                        <th
                          scope="col"
                          className="border-0 fw-semibold text-muted small d-none d-lg-table-cell"
                        >
                          DESCRIPTION
                        </th>
                        <th
                          scope="col"
                          className="border-0 fw-semibold text-muted small"
                        >
                          DATE
                        </th>
                        <th
                          scope="col"
                          className="border-0 fw-semibold text-muted small"
                        >
                          AUTHOR
                        </th>
                        <th
                          scope="col"
                          className="border-0 fw-semibold text-muted small text-center"
                        >
                          ACTIONS
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {blogs.map((blog) => (
                        <tr
                          key={blog._id}
                          className="align-middle"
                          style={{ cursor: "pointer" }}
                          onClick={() => navigate(`/blog/${blog._id}`)}
                        >
                          <td className="border-0 py-3">
                            <img
                              src={blog.image || "/placeholder.svg"}
                              alt={blog.title}
                              className="rounded"
                              style={{
                                width: "50px",
                                height: "50px",
                                objectFit: "cover",
                              }}
                            />
                          </td>
                          <td className="border-0">
                            <div
                              className="fw-semibold text-dark"
                              style={{ maxWidth: "200px" }}
                            >
                              {blog.title}
                            </div>
                          </td>
                          <td className="border-0 d-none d-lg-table-cell">
                            <div
                              className="text-muted small"
                              style={{ maxWidth: "250px" }}
                            >
                              {blog.description.substring(0, 80)}...
                            </div>
                          </td>
                          <td className="border-0">
                            <small className="text-muted">
                              {new Date(blog.createdAt).toLocaleDateString()}
                            </small>
                          </td>
                          <td className="border-0">
                            <span className="badge bg-light text-dark fw-normal border">
                              {blog.author?.email?.split("@")[0] || "Guest"}
                            </span>
                          </td>
                          <td className="border-0 text-center">
                            <div
                              className="btn-group btn-group-sm"
                              role="group"
                              onClick={(e) => e.stopPropagation()}
                            >
                              <Link
                                to={`/blog/${blog._id}`}
                                className={`btn btn-outline-secondary border-0 ${user?._id === blog.author?._id
                                  ? ""
                                  : "rounded-end"
                                  }`}
                                title="View Blog"
                                style={{
                                  borderRadius:
                                    user?._id === blog.author?._id
                                      ? "8px 0 0 8px"
                                      : "8px",
                                }}
                              >
                                <i className="bi bi-eye"></i>
                              </Link>
                              {user?._id === blog.author?._id && (
                                <>
                                  <button
                                    className="btn border-0"
                                    onClick={() => handleEdit(blog)}
                                    title="Edit Blog"
                                    style={{
                                      backgroundColor: "#fbbf24",
                                      color: "white",
                                    }}
                                  >
                                    <i className="bi bi-pencil"></i>
                                  </button>
                                  <button
                                    className="btn btn-outline-danger border-0"
                                    onClick={() => handleDelete(blog._id)}
                                    title="Delete Blog"
                                    style={{ borderRadius: "0 8px 8px 0" }}
                                  >
                                    <i className="bi bi-trash"></i>
                                  </button>
                                </>
                              )}
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Mobile Card View */}
              <div className="d-md-none">
                {blogs.map((blog) => (
                  <div
                    key={blog._id}
                    className="card border-0 shadow-sm mb-3 blog-card-hover"
                    style={{ borderRadius: "16px", cursor: "pointer" }}
                    onClick={() => navigate(`/blog/${blog._id}`)}
                  >
                    <div className="card-body p-3">
                      <div className="d-flex align-items-start mb-3">
                        <img
                          src={blog.image || "/placeholder.svg"}
                          alt={blog.title}
                          className="rounded me-3 flex-shrink-0"
                          style={{
                            width: "60px",
                            height: "60px",
                            objectFit: "cover",
                          }}
                        />
                        <div className="flex-grow-1">
                          <h6 className="mb-1 fw-semibold text-dark">
                            {blog.title}
                          </h6>
                          <div className="d-flex align-items-center gap-2">
                            <small className="text-muted">
                              <i className="bi bi-person me-1"></i>
                              {blog.author?.email?.split("@")[0]}
                            </small>
                            <small className="text-muted">
                              <i className="bi bi-calendar3 me-1"></i>
                              {new Date(blog.createdAt).toLocaleDateString()}
                            </small>
                          </div>
                        </div>
                      </div>
                      <p className="text-muted mb-3 small">
                        {blog.description.substring(0, 100)}...
                      </p>
                      <div
                        className="d-flex gap-2"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <Link
                          to={`/blog/${blog._id}`}
                          className={`btn btn-outline-secondary btn-sm flex-fill ${user?._id !== blog.author?._id ? "w-100" : ""
                            }`}
                        >
                          <i className="bi bi-eye me-1"></i>
                          View
                        </Link>
                        {user?._id === blog.author?._id && (
                          <>
                            <button
                              className="btn btn-sm flex-fill text-white"
                              onClick={() => handleEdit(blog)}
                              style={{ backgroundColor: "#fbbf24" }}
                            >
                              <i className="bi bi-pencil me-1"></i>
                              Edit
                            </button>
                            <button
                              className="btn btn-outline-danger btn-sm flex-fill"
                              onClick={() => handleDelete(blog._id)}
                            >
                              <i className="bi bi-trash me-1"></i>
                              Delete
                            </button>
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>

        {/* Sidebar Section */}
        <div className="col-lg-3 order-1 order-lg-2">
          <div
            className="card border-0 shadow-sm position-sticky"
            style={{ top: "20px", borderRadius: "16px" }}
          >
            <div className="card-body p-3 text-center">
              {user ? (
                <>
                  <div className="mb-3">
                    {user.profileImage ? (
                      <img
                        src={user.profileImage || "/placeholder.svg"}
                        alt="Profile"
                        className="rounded-circle border-3"
                        style={{
                          width: "80px",
                          height: "80px",
                          objectFit: "cover",
                          border: "3px solid #6366f1",
                        }}
                      />
                    ) : (
                      <div
                        className="rounded-circle d-flex align-items-center justify-content-center mx-auto border-3"
                        style={{
                          width: "80px",
                          height: "80px",
                          backgroundColor: "#f8fafc",
                          border: "3px solid #6366f1",
                        }}
                      >
                        <i
                          className="bi bi-person-fill fs-2"
                          style={{ color: "#6366f1" }}
                        ></i>
                      </div>
                    )}
                  </div>

                  <h6 className="fw-bold text-dark mb-1">My Profile</h6>
                  <p className="text-muted small mb-3">{user.email}</p>

                  <div className="row text-center">
                    <div className="col-6">
                      <div
                        className="p-2 rounded"
                        style={{ backgroundColor: "#f8fafc" }}
                      >
                        <div className="fw-bold" style={{ color: "#6366f1" }}>
                          {
                            blogs.filter((b) => b.author?._id === user?._id)
                              .length
                          }
                        </div>
                        <small className="text-muted">My Blogs</small>
                      </div>
                    </div>
                    <div className="col-6">
                      <div
                        className="p-2 rounded"
                        style={{ backgroundColor: "#f8fafc" }}
                      >
                        <div className="fw-bold" style={{ color: "#6366f1" }}>
                          {blogs.length}
                        </div>
                        <small className="text-muted">Total</small>
                      </div>
                    </div>
                  </div>
                </>
              ) : (
                <div className="py-4">
                  <div
                    className="rounded-circle d-flex align-items-center justify-content-center mx-auto mb-3"
                    style={{
                      width: "80px",
                      height: "80px",
                      backgroundColor: "#f1f5f9",
                    }}
                  >
                    <i className="bi bi-person-plus-fill fs-2 text-muted"></i>
                  </div>
                  <h6 className="fw-bold text-dark mb-2">Welcome Guest!</h6>
                  <p className="text-muted small mb-4">
                    Sign in to share your stories and join the conversation.
                  </p>
                  <Link
                    to="/login"
                    className="btn btn-sm text-white px-4 fw-semibold"
                    style={{
                      backgroundColor: "#6366f1",
                      borderRadius: "10px",
                    }}
                  >
                    Login Now
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
      {showForm && <BlogForm blog={editingBlog} onClose={handleFormClose} />}
    </div>
  );
};

export default Dashboard;
