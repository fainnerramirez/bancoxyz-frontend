export interface User {
  id: number;
  name: string;
  email: string;
}

export interface Session {
  token: string;
  user: User;
}

type CredentialsValue = {
    email: string
    password: string
}

export type { CredentialsValue }