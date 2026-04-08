import PostItem from './PostItem';

function PostList({ posts, onToggleDone, onDeletePost, onOpenModal }) {
  if (posts.length === 0) {
    return <p className="empty-message">아직 게시물이 없습니다.</p>;
  }

  return (
    <section className="post-list-section">
      <h2>게시물 목록</h2>
      <ul className="post-list">
        {posts.map((post) => (
          <PostItem
            key={post.id}
            post={post}
            onToggleDone={onToggleDone}
            onDeletePost={onDeletePost}
            onOpenModal={onOpenModal}
          />
        ))}
      </ul>
    </section>
  );
}

export default PostList;