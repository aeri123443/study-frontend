import { useState } from 'react';
import Title from '@/components/common/Title';
import Input from '@/components/common/Input';
import Button from '@/components/common/Button';
import { resetPassword } from '@/api/auth';

export default function ResetPasswordPage() {
  const [form, setForm] = useState({
    email: '',
    newPassword: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await resetPassword(form);
      alert('비밀번호가 변경되었습니다.');
    } catch (error) {
      alert(error.message);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <Title>비밀번호 초기화</Title>
      <Input
        name="email"
        placeholder="이메일"
        value={form.email}
        onChange={handleChange}
      />
      <Input
        name="newPassword"
        type="password"
        placeholder="새 비밀번호"
        value={form.newPassword}
        onChange={handleChange}
      />
      <Button type="submit">변경하기</Button>
    </form>
  );
}