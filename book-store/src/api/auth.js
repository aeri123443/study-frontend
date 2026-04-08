import { USERS_KEY, getStorage, setStorage, initializeStorage } from '@/api/storage';

initializeStorage();

const delay = (ms = 300) => new Promise((resolve) => setTimeout(resolve, ms));

export async function signUpUser(form) {
  await delay();

  const users = getStorage(USERS_KEY);
  const exists = users.find((user) => user.email === form.email);

  if (exists) {
    throw new Error('이미 존재하는 이메일입니다.');
  }

  const newUser = {
    id: Date.now(),
    email: form.email,
    password: form.password,
    nickname: form.nickname,
  };

  setStorage(USERS_KEY, [...users, newUser]);

  return {
    id: newUser.id,
    email: newUser.email,
    nickname: newUser.nickname,
  };
}

export async function loginUser(form) {
  await delay();

  const users = getStorage(USERS_KEY);
  const found = users.find(
    (user) => user.email === form.email && user.password === form.password,
  );

  if (!found) {
    throw new Error('이메일 또는 비밀번호가 올바르지 않습니다.');
  }

  return {
    id: found.id,
    email: found.email,
    nickname: found.nickname,
  };
}

export async function resetPassword({ email, newPassword }) {
  await delay();

  const users = getStorage(USERS_KEY);
  const target = users.find((user) => user.email === email);

  if (!target) {
    throw new Error('가입되지 않은 이메일입니다.');
  }

  const updated = users.map((user) =>
    user.email === email ? { ...user, password: newPassword } : user,
  );

  setStorage(USERS_KEY, updated);

  return { success: true };
}