"use client";

import { useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";

const ReplyForm = ({ commentId, onReplyAdded, onCancel }) => {
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!text.trim()) {
      toast.warning("Please enter a reply");
      return;
    }

    if (text.length > 5000) {
      toast.error("Reply cannot exceed 5000 characters");
      return;
    }

    setLoading(true);

    try {
      const token = localStorage.getItem("token");
      const response = await axios.post(
        `${process.env.REACT_APP_API_URL}/comments/${commentId}/replies`,
        { text },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      toast.success("Reply posted successfully!");
      setText("");
      onReplyAdded(response.data);
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to post reply");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="mb-3 ms-3 ms-md-4">
      <div className="mb-3">
        <textarea
          className="form-control"
          rows={3}
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Write your reply here..."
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
          className="btn btn-sm text-white fw-semibold"
          disabled={loading || !text.trim()}
          style={{
            backgroundColor: "#6366f1",
            borderRadius: "10px",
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
              Replying...
            </>
          ) : (
            <>
              <i className="bi bi-reply me-1"></i>
              Reply
            </>
          )}
        </button>

        <button
          type="button"
          className="btn btn-sm btn-outline-secondary"
          onClick={onCancel}
          disabled={loading}
          style={{ borderRadius: "10px" }}
        >
          Cancel
        </button>
      </div>
    </form>
  );
};

export default ReplyForm;
