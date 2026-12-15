export interface UserProfile {
  id: string
  login: string
  displayName: string
  createdAt: string
}

export interface AuthLoginResponse {
  accessToken: string
  user: UserProfile
}

export type AuthRegisterResponse = Pick<
  UserProfile,
  'id' | 'login' | 'createdAt'
>

export interface AuthRequestData {
  login: string
  password: string
}
