"use client";

import { useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import ReplyForm from "./ReplyForm";

const CommentThread = ({ comment, onCommentUpdated, currentUserId, isAuthenticated }) => {
  const [showReplyForm, setShowReplyForm] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(comment.text);
  const [loading, setLoading] = useState(false);

  const handleReplyClick = () => {
    if (!isAuthenticated) {
      toast.info("Please log in to reply to comments");
      return;
    }
    setShowReplyForm(!showReplyForm);
  };

  const handleDeleteComment = async () => {
    if (!window.confirm("Are you sure you want to delete this comment?")) return;

    try {
      const token = localStorage.getItem("token");
      await axios.delete(
        `${process.env.REACT_APP_API_URL}/comments/${comment._id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      toast.success("Comment deleted");
      onCommentUpdated(null, comment._id); // Signal parent to remove from list
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to delete comment");
    }
  };

  const handleUpdateComment = async (e) => {
    e.preventDefault();
    if (!editText.trim()) return;

    setLoading(true);
    try {
      const token = localStorage.getItem("token");
      const response = await axios.put(
        `${process.env.REACT_APP_API_URL}/comments/${comment._id}`,
        { text: editText },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      toast.success("Comment updated");
      onCommentUpdated(response.data);
      setIsEditing(false);
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to update comment");
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteReply = async (replyIndex) => {
    if (!window.confirm("Are you sure you want to delete this reply?")) return;

    try {
      const token = localStorage.getItem("token");
      const response = await axios.delete(
        `${process.env.REACT_APP_API_URL}/comments/${comment._id}/replies/${replyIndex}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      toast.success("Reply deleted");
      onCommentUpdated(response.data);
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to delete reply");
    }
  };

  const handleReplyAdded = (updatedComment) => {
    onCommentUpdated(updatedComment);
    setShowReplyForm(false);
  };

  const isAuthor = currentUserId === comment.author?._id;

  return (
    <div className="mb-4 p-3 rounded-4 shadow-sm border border-light bg-white">
      <div className="d-flex justify-content-between align-items-start mb-2">
        <div className="d-flex align-items-center">
          <div
            className="rounded-circle me-2 d-flex align-items-center justify-content-center text-white fw-bold"
            style={{
              width: "32px",
              height: "32px",
              backgroundColor: "#6366f1",
              fontSize: "12px",
            }}
          >
            {comment.author?.email?.charAt(0).toUpperCase() || "U"}
          </div>
          <div>
            <div className="fw-bold text-dark small">
              {comment.author?.email?.split("@")[0] || "Unknown User"}
            </div>
            <div className="text-muted" style={{ fontSize: "11px" }}>
              {new Date(comment.createdAt).toLocaleDateString()}
            </div>
          </div>
        </div>

        {isAuthor && !isEditing && (
          <div className="dropdown">
            <button
              className="btn btn-link text-muted p-0"
              type="button"
              data-bs-toggle="dropdown"
            >
              <i className="bi bi-three-dots-vertical"></i>
            </button>
            <ul className="dropdown-menu dropdown-menu-end shadow-sm border-0 rounded-3">
              <li>
                <button
                  className="dropdown-item small"
                  onClick={() => setIsEditing(true)}
                >
                  <i className="bi bi-pencil me-2"></i>Edit
                </button>
              </li>
              <li>
                <button
                  className="dropdown-item small text-danger"
                  onClick={handleDeleteComment}
                >
                  <i className="bi bi-trash me-2"></i>Delete
                </button>
              </li>
            </ul>
          </div>
        )}
      </div>

      {isEditing ? (
        <form onSubmit={handleUpdateComment} className="mt-2">
          <textarea
            className="form-control mb-2"
            rows="2"
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
            style={{ fontSize: "14px", borderRadius: "10px" }}
          />
          <div className="d-flex gap-2">
            <button
              type="submit"
              className="btn btn-sm text-white px-3"
              style={{ backgroundColor: "#6366f1", borderRadius: "8px" }}
              disabled={loading}
            >
              Save
            </button>
            <button
              type="button"
              className="btn btn-sm btn-outline-secondary px-3"
              style={{ borderRadius: "8px" }}
              onClick={() => setIsEditing(false)}
              disabled={loading}
            >
              Cancel
            </button>
          </div>
        </form>
      ) : (
        <div className="text-dark mb-3" style={{ fontSize: "14px", whiteSpace: "pre-wrap" }}>
          {comment.text}
        </div>
      )}

      <div className="d-flex align-items-center gap-3">
        <button
          className="btn btn-link p-0 text-decoration-none small fw-semibold"
          style={{ color: "#6366f1", fontSize: "13px" }}
          onClick={handleReplyClick}
        >
          <i className="bi bi-reply me-1"></i>Reply
        </button>
        {comment.replies?.length > 0 && (
          <span className="text-muted small" style={{ fontSize: "12px" }}>
            {comment.replies.length} {comment.replies.length === 1 ? "reply" : "replies"}
          </span>
        )}
      </div>

      {showReplyForm && (
        <div className="mt-4">
          <ReplyForm
            commentId={comment._id}
            onReplyAdded={handleReplyAdded}
            onCancel={() => setShowReplyForm(false)}
          />
        </div>
      )}

      {comment.replies?.length > 0 && (
        <div className="mt-4 ps-3 border-start" style={{ borderColor: "#f1f5f9" }}>
          {comment.replies.map((reply, index) => (
            <div key={reply._id || index} className="mb-3">
              <div className="d-flex justify-content-between align-items-start mb-1">
                <div className="d-flex align-items-center">
                  <div
                    className="rounded-circle me-2 d-flex align-items-center justify-content-center text-white"
                    style={{
                      width: "24px",
                      height: "24px",
                      backgroundColor: "#94a3b8",
                      fontSize: "10px",
                    }}
                  >
                    {reply.author?.email?.charAt(0).toUpperCase() || "U"}
                  </div>
                  <div className="fw-bold text-dark" style={{ fontSize: "12px" }}>
                    {reply.author?.email?.split("@")[0] || "Unknown"}
                  </div>
                </div>
                {currentUserId === reply.author?._id && (
                  <button
                    className="btn btn-link text-danger p-0"
                    onClick={() => handleDeleteReply(index)}
                  >
                    <i className="bi bi-trash small" style={{ fontSize: "12px" }}></i>
                  </button>
                )}
              </div>
              <div
                className="text-muted ms-4"
                style={{ fontSize: "13px", whiteSpace: "pre-wrap" }}
              >
                {reply.text}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default CommentThread;
