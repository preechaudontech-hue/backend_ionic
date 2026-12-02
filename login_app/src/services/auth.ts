export const API = 'https://ionic-backend-8z2l.onrender.com/api';

export interface User {
  studentId: string;
  name: string;
}

// ช่วยอ่านผลลัพธ์จากเซิร์ฟเวอร์ ถ้าไม่สำเร็จให้โยนข้อความ error ที่เซิร์ฟเวอร์ส่งมา
async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
  const res = await fetch(API + path, options);
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || 'เกิดข้อผิดพลาด');
  return data as T;
}

export function login(username: string, password: string) {
  return request<{ token: string; user: User }>('/auth/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username, password }),
  });
}

export const saveToken = (token: string) => localStorage.setItem('token', token);
export const getToken = () => localStorage.getItem('token');
export const clearToken = () => localStorage.removeItem('token');

export async function getMe() {
  const data = await request<{ user: User }>('/auth/me', {
    headers: { Authorization: `Bearer ${getToken()}` },
  });
  return data.user;
}
