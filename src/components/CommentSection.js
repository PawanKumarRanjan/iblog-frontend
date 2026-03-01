"use client";

import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";
import CommentForm from "./CommentForm";
import CommentThread from "./CommentThread";

const CommentSection = ({ blogId, currentUserId, isAuthenticated }) => {
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchComments();
  }, [blogId]);

  const fetchComments = async () => {
    try {
      setLoading(true);
      const response = await axios.get(
        `${process.env.REACT_APP_API_URL}/comments/${blogId}`
      );
      setComments(response.data);
      setError(null);
    } catch (err) {
      setError("Failed to load comments");
      console.error("Error fetching comments:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleCommentAdded = (newComment) => {
    setComments([newComment, ...comments]);
  };

  const handleCommentUpdated = (updatedComment, id) => {
    if (!updatedComment) {
      // Deletion case
      setComments(comments.filter((c) => c._id !== id));
    } else {
      // Update/Reply case
      setComments(
        comments.map((c) =>
          c._id === updatedComment._id ? updatedComment : c
        )
      );
    }
  };

  return (
    <div className="mt-5 pt-4" style={{ borderTop: "1px solid #e2e8f0" }}>
      <h3 className="mb-4 fw-bold text-dark">
        <i className="bi bi-chat-left-quote me-2" style={{ color: "#6366f1" }}></i>
        Comments ({comments.length})
      </h3>

      {isAuthenticated ? (
        <div className="mb-5 p-4" style={{ backgroundColor: "#f8fafc", borderRadius: "16px" }}>
          <CommentForm
            blogId={blogId}
            onCommentAdded={handleCommentAdded}
            isReply={false}
          />
        </div>
      ) : (
        <div
          className="alert alert-info mb-4"
          role="alert"
          style={{ borderRadius: "12px" }}
        >
          <i className="bi bi-info-circle me-2"></i>
          <strong>Join the discussion!</strong> Please{" "}
          <Link to="/login" className="alert-link">
            log in
          </Link>{" "}
          or{" "}
          <Link to="/signup" className="alert-link">
            sign up
          </Link>{" "}
          to post a comment.
        </div>
      )}

      {loading ? (
        <div className="text-center py-5">
          <div
            className="spinner-border mb-3"
            role="status"
            style={{ color: "#6366f1" }}
          >
            <span className="visually-hidden">Loading comments...</span>
          </div>
          <p className="text-muted">Loading comments...</p>
        </div>
      ) : error ? (
        <div className="alert alert-danger" role="alert">
          <i className="bi bi-exclamation-triangle me-2"></i>
          {error}
        </div>
      ) : comments.length === 0 ? (
        <div
          className="text-center py-5"
          style={{
            backgroundColor: "#f8fafc",
            borderRadius: "16px",
          }}
        >
          <i
            className="bi bi-chat-left display-6 mb-3"
            style={{ color: "#cbd5e1" }}
          ></i>
          <p className="text-muted">
            No comments yet. Be the first to share your thoughts!
          </p>
        </div>
      ) : (
        <div>
          {comments.map((comment) => (
            <CommentThread
              key={comment._id}
              comment={comment}
              onCommentUpdated={handleCommentUpdated}
              currentUserId={currentUserId}
              isAuthenticated={isAuthenticated}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default CommentSection;
