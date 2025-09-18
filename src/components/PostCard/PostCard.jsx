import "./PostCard.css";

function PostCard({ post, onClick }) {
  return (
    <article
      className="post-card"
      onClick={() => onClick(post)}
    >
      <header>
        <img
          src={post.img}
          srcSet={`${post.img_2x} 2x`}
          alt={post.title}
        />
        <span className="post-tag">
          {post.tags}
        </span>
        <h3 className="post-title">
          {post.title}
        </h3>
      </header>
      <div className="post-meta">
        <span>{post.autor}</span>
        <span>{post.date}</span>
        <span>{post.views}</span>
      </div>
      <p className="post-text">
        {post.text.length > 70
          ? `${post.text.slice(0, 70)}...`
          : post.text}
      </p>
    </article>
  );
}

PostCard.displayName = "Post Card";

export default PostCard;
