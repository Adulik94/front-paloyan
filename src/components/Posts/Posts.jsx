import "./Posts.css";
import { useState } from "react";
import PostCard from "../PostCard/PostCard.jsx";
import { usePosts } from "../../hooks/usePosts.js";

function PostModal({ post, onClose }) {
  if (!post) return null;

  return (
    <div className="post-modal" onClick={onClose}>
      <div
        className="post-modal-content"
        onClick={(e) => e.stopPropagation()}
      >
        <h2 className="modal-title">
          {post.title}
        </h2>
        <p className="modal-text">{post.text}</p>
        <button onClick={onClose}>Закрыть</button>
      </div>
    </div>
  );
}

function Posts({ search }) {
  const { posts, loading, error } = usePosts();
  const [selectedPost, setSelectedPost] =
    useState(null);

  const filteredPosts = posts.filter(
    (post) =>
      post.title
        .toLowerCase()
        .includes(search.toLowerCase()) ||
      post.text
        .toLowerCase()
        .includes(search.toLowerCase())
  );

  if (loading) return <p>Loading posts...</p>;
  if (error)
    return (
      <p>Error loading posts: {error.message}</p>
    );

  return (
    <main className="posts-container">
      <div className="posts-grid">
        {filteredPosts.map((post, index) => (
          <PostCard
            key={index}
            post={post}
            onClick={setSelectedPost}
          />
        ))}
      </div>

      <PostModal
        post={selectedPost}
        onClose={() => setSelectedPost(null)}
      />
    </main>
  );
}

Posts.displayName = "Posts";

export default Posts;
