import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Title from '@/components/common/Title';
import Input from '@/components/common/Input';
import Button from '@/components/common/Button';
import { loginUser } from '@/api/auth';
import useAuth from '@/hooks/useAuth';

export default function LoginPage() {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [form, setForm] = useState({
    email: '',
    password: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const user = await loginUser(form);
      login(user);
      navigate('/books');
    } catch (error) {
      alert(error.message);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <Title>로그인</Title>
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
      <Button type="submit">로그인</Button>
      <div style={{ marginTop: 12 }}>
        <Link to="/reset-password">비밀번호 초기화</Link>
      </div>
    </form>
  );
}