export interface User {
  id?: number;
  email: string;
  username: string;
  role: 'user' | 'admin';
  token?: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest extends LoginRequest {
  username: string;
}
