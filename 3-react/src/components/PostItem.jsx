function PostItem({ post, onToggleDone, onDeletePost, onOpenModal }) {
  const { id, title, content, isDone } = post;

  return (
    <li className="post-item">
      <div className="post-left">
        <input
          type="checkbox"
          checked={isDone}
          onChange={() => onToggleDone(id)}
        />

        <div className="post-text">
          <h3 className={isDone ? 'done' : ''}>{title}</h3>
          <p>{content}</p>
        </div>
      </div>

      <div className="post-buttons">
        <button onClick={() => onOpenModal(post)}>상세보기</button>
        <button className="delete-button" onClick={() => onDeletePost(id)}>
          삭제
        </button>
      </div>
    </li>
  );
}

export default PostItem;