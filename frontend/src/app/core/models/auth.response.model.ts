export interface UserInfo {
  id: number;
  name: string;
  email: string;
  email_verified_at: string | null;
  role_id: number;
  created_at: string;
  updated_at: string;
}

export interface AuthResponse {
  response_code: string;
  status: string;
  message: string;
  user_info: UserInfo;
  token: string;
}
