"use client";

import { useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";

const CommentForm = ({ blogId, onCommentAdded, isReply = false, onCancel }) => {
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!text.trim()) {
      toast.warning("Please enter a comment");
      return;
    }

    if (text.length > 5000) {
      toast.error("Comment cannot exceed 5000 characters");
      return;
    }

    setLoading(true);

    try {
      const token = localStorage.getItem("token");
      const response = await axios.post(
        `${process.env.REACT_APP_API_URL}/comments/${blogId}`,
        { text },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      toast.success("Comment posted successfully!");
      setText("");
      onCommentAdded(response.data);
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Failed to post comment"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="mb-4">
      <div className="mb-3">
        <label htmlFor="commentText" className="form-label fw-semibold">
          {isReply ? "Add a Reply" : "Add a Comment"}
        </label>
        <textarea
          id="commentText"
          className="form-control"
          rows={isReply ? 3 : 4}
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder={
            isReply
              ? "Write your reply here..."
              : "Share your thoughts about this blog..."
          }
          disabled={loading}
          style={{
            borderColor: "#e2e8f0",
            borderRadius: "12px",
            fontSize: "14px",
          }}
        />
        <small className="text-muted d-block mt-2">
          {text.length}/5000 characters
        </small>
      </div>

      <div className="d-flex gap-2">
        <button
          type="submit"
          className="btn text-white fw-semibold"
          disabled={loading || !text.trim()}
          style={{
            backgroundColor: "#6366f1",
            borderRadius: "12px",
            transition: "all 0.3s ease",
          }}
          onMouseOver={(e) => {
            if (!loading && text.trim())
              e.target.style.backgroundColor = "#5855eb";
          }}
          onMouseOut={(e) => {
            if (!loading && text.trim())
              e.target.style.backgroundColor = "#6366f1";
          }}
        >
          {loading ? (
            <>
              <span
                className="spinner-border spinner-border-sm me-2"
                role="status"
                aria-hidden="true"
              ></span>
              Posting...
            </>
          ) : (
            <>
              <i className="bi bi-send me-2"></i>
              {isReply ? "Reply" : "Comment"}
            </>
          )}
        </button>

        {isReply && (
          <button
            type="button"
            className="btn btn-outline-secondary"
            onClick={onCancel}
            disabled={loading}
            style={{ borderRadius: "12px" }}
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  );
};

export default CommentForm;
