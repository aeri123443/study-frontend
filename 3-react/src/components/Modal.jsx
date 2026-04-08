function Modal({ post, onClose }) {
  if (!post) return null;

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div
        className="modal"
        onClick={(e) => {
          e.stopPropagation();
        }}
      >
        <h2>{post.title}</h2>
        <p className="modal-date">작성일: {post.createdAt}</p>
        <p className="modal-content">{post.content}</p>
        <p>
          상태: <strong>{post.isDone ? '완료' : '진행 중'}</strong>
        </p>
        <button className="close-button" onClick={onClose}>
          닫기
        </button>
      </div>
    </div>
  );
}

export default Modal;