import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Title from '@/components/common/Title';
import Input from '@/components/common/Input';
import Button from '@/components/common/Button';
import { signUpUser } from '@/api/auth';
import useAuth from '@/hooks/useAuth';

export default function SignUpPage() {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [form, setForm] = useState({
    email: '',
    password: '',
    nickname: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.email || !form.password || !form.nickname) {
      alert('모든 값을 입력해주세요.');
      return;
    }

    try {
      const user = await signUpUser(form);
      login(user);
      navigate('/books');
    } catch (error) {
      alert(error.message);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <Title>회원가입</Title>
      <Input
        name="email"
        placeholder="이메일"
        value={form.email}
        onChange={handleChange}
      />
      <Input
        name="password"
        type="password"
        placeholder="비밀번호"
        value={form.password}
        onChange={handleChange}
      />
      <Input
        name="nickname"
        placeholder="닉네임"
        value={form.nickname}
        onChange={handleChange}
      />
      <Button type="submit">회원가입</Button>
    </form>
  );
}