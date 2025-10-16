// eslint-disable-next-line @typescript-eslint/no-unused-vars
const Roles = {
  ROLE_ADMIN: 'ROLE_ADMIN',
  ROLE_JUDGE: 'ROLE_JUDGE',
  ROLE_SUPER: 'ROLE_SUPER',
  '': ''
} as const;

export type UserRoles = keyof typeof Roles;
