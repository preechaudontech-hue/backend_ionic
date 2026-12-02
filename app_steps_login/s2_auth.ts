export const API = 'https://ionic-backend-8z2l.onrender.com/api';

export interface User {
  studentId: string;
  name: string;
}

export async function login(username: string, password: string) {
  const res = await fetch(API + '/auth/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username, password }),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || 'เกิดข้อผิดพลาด');
  return data as { token: string; user: User };
}
