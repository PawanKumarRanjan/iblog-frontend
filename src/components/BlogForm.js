"use client";

import { useState, useEffect } from "react";
import axios from "axios";
import { toast } from "react-toastify";

const BlogForm = ({ blog, onClose }) => {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
  });
  const [image, setImage] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (blog) {
      setFormData({
        title: blog.title,
        description: blog.description,
      });
    }
  }, [blog]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleImageChange = (e) => {
    setImage(e.target.files[0]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const formDataToSend = new FormData();
      formDataToSend.append("title", formData.title);
      formDataToSend.append("description", formData.description);

      if (image) {
        formDataToSend.append("image", image);
      } else if (!blog) {
        toast.error("Please select an image");
        setLoading(false);
        return;
      }

      const url = blog
        ? `${process.env.REACT_APP_API_URL}/blogs/${blog._id}`
        : `${process.env.REACT_APP_API_URL}/blogs`;

      const method = blog ? "put" : "post";

      await axios[method](url, formDataToSend, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      toast.success(`Blog ${blog ? "updated" : "created"} successfully`);
      onClose();
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          `Failed to ${blog ? "update" : "create"} blog`
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="position-fixed top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center"
      style={{ backgroundColor: "rgba(0,0,0,0.5)", zIndex: 1050 }}
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-11 col-sm-10 col-md-8 col-lg-6">
            <div
              className="card border-0 shadow-lg"
              style={{ borderRadius: "20px" }}
            >
              <div
                className="card-header border-0 text-white py-4"
                style={{
                  backgroundColor: "#6366f1",
                  borderRadius: "20px 20px 0 0",
                }}
              >
                <div className="d-flex justify-content-between align-items-center">
                  <h4 className="mb-0 fw-bold">
                    <i
                      className={`bi ${
                        blog ? "bi-pencil-square" : "bi-plus-circle"
                      } me-2`}
                    ></i>
                    {blog ? "Edit Blog Post" : "Create New Blog"}
                  </h4>
                  <button
                    type="button"
                    className="btn-close btn-close-white"
                    onClick={onClose}
                    aria-label="Close"
                  ></button>
                </div>
              </div>
              <div className="card-body p-4">
                <form onSubmit={handleSubmit}>
                  <div className="mb-4">
                    <label
                      htmlFor="title"
                      className="form-label fw-semibold text-dark"
                    >
                      <i
                        className="bi bi-type me-2"
                        style={{ color: "#6366f1" }}
                      ></i>
                      Blog Title
                    </label>
                    <input
                      type="text"
                      className="form-control form-control-lg border-0 shadow-sm"
                      id="title"
                      name="title"
                      value={formData.title}
                      onChange={handleChange}
                      placeholder="Enter an engaging title for your blog"
                      required
                      style={{
                        borderRadius: "12px",
                        backgroundColor: "#f8fafc",
                      }}
                    />
                  </div>

                  <div className="mb-4">
                    <label
                      htmlFor="image"
                      className="form-label fw-semibold text-dark"
                    >
                      <i
                        className="bi bi-image me-2"
                        style={{ color: "#6366f1" }}
                      ></i>
                      Featured Image
                    </label>
                    <input
                      type="file"
                      className="form-control border-0 shadow-sm"
                      id="image"
                      accept="image/*"
                      onChange={handleImageChange}
                      required={!blog}
                      style={{
                        borderRadius: "12px",
                        backgroundColor: "#f8fafc",
                      }}
                    />
                    {blog && !image && (
                      <div className="form-text">
                        <i
                          className="bi bi-info-circle me-1"
                          style={{ color: "#6366f1" }}
                        ></i>
                        Leave empty to keep the current image
                      </div>
                    )}
                  </div>

                  <div className="mb-4">
                    <label
                      htmlFor="description"
                      className="form-label fw-semibold text-dark"
                    >
                      <i
                        className="bi bi-text-paragraph me-2"
                        style={{ color: "#6366f1" }}
                      ></i>
                      Blog Content
                    </label>
                    <textarea
                      className="form-control border-0 shadow-sm"
                      id="description"
                      name="description"
                      value={formData.description}
                      onChange={handleChange}
                      required
                      rows="8"
                      placeholder="Write your blog content here..."
                      style={{
                        resize: "vertical",
                        borderRadius: "12px",
                        backgroundColor: "#f8fafc",
                      }}
                    />
                  </div>

                  <div className="d-flex gap-3 justify-content-end">
                    <button
                      type="button"
                      className="btn btn-outline-secondary px-4 border-0 shadow-sm"
                      onClick={onClose}
                      style={{ borderRadius: "12px" }}
                    >
                      <i className="bi bi-x-circle me-1"></i>
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="btn text-white px-4 fw-semibold border-0 shadow-sm"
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
                          {blog ? "Updating..." : "Creating..."}
                        </>
                      ) : (
                        <>
                          <i
                            className={`bi ${
                              blog ? "bi-check-circle" : "bi-plus-circle"
                            } me-1`}
                          ></i>
                          {blog ? "Update Blog" : "Create Blog"}
                        </>
                      )}
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BlogForm;
