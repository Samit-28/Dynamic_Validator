export class RegisterDto {
  username: string;
  password: string;
  email?: string;
  age?: number;
}

export class LoginDto {
  username: string;
  password: string;
}
