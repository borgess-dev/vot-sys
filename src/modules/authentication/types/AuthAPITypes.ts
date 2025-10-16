import type { UserRoles } from "../enums/AuthenticationEnums";

export type SignInRequest = {
  login: string;
  password: string;
};

export type SignInResponse = {
  name: string;
  username: string;
  email: string;
  role: UserRoles
  expiresAt: number;
}
