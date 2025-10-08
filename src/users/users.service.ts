/* eslint-disable @typescript-eslint/no-unsafe-return */
/* eslint-disable @typescript-eslint/no-unsafe-member-access */
/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-unsafe-assignment */
/* eslint-disable @typescript-eslint/no-unsafe-call */
/* eslint-disable @typescript-eslint/require-await */
import { Injectable } from '@nestjs/common';
import * as bcrypt from 'bcrypt';

export type User = {
  id: number;
  username: string;
  passwordHash: string;
  email?: string;
  age?: number;
};

@Injectable()
export class UsersService {
  private users: User[] = [];
  private idSeq = 1;

  async create(username: string, password: string, extras: Partial<User> = {}) {
    const passwordHash = await bcrypt.hash(password, 10);
    const user: User = { id: this.idSeq++, username, passwordHash, ...extras };
    this.users.push(user);
    console.log('📦 Current users:', this.users);
    const { passwordHash: _passwordHash, ...safe } = user;
    return safe;
  }

  async findByUsername(username: string) {
    return this.users.find((u) => u.username === username);
  }

  async validatePassword(user: User, plain: string) {
    return bcrypt.compare(plain, user.passwordHash);
  }
}
