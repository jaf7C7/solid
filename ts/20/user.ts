// User is the one type used wherever a user appears in the app.
export interface User {
  id: string;
  email: string;
  name: string;
  createdAt?: string;
  isAdmin?: boolean;
  passwordHash?: string;
  password?: string;
  confirmPassword?: string;
}
