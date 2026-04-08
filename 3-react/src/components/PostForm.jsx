import { useState } from 'react';

function PostForm({ onAddPost }) {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!title.trim() || !content.trim()) {
      alert('제목과 내용을 입력해주세요.');
      return;
    }

    onAddPost(title, content);

    setTitle('');
    setContent('');
  };

  return (
    <form className="post-form" onSubmit={handleSubmit}>
      <h2>새 게시물 추가</h2>

      <input
        type="text"
        placeholder="제목을 입력하세요"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <textarea
        placeholder="내용을 입력하세요"
        value={content}
        onChange={(e) => setContent(e.target.value)}
      />

      <button type="submit">추가하기</button>
    </form>
  );
}

export default PostForm;