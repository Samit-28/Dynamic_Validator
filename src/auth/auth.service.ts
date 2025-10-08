/* eslint-disable @typescript-eslint/no-unsafe-call */
/* eslint-disable @typescript-eslint/no-unsafe-member-access */
/* eslint-disable @typescript-eslint/no-unsafe-argument */
/* eslint-disable @typescript-eslint/no-unsafe-assignment */
import { Injectable, UnauthorizedException } from '@nestjs/common';
import { UsersService } from '../users/users.service';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {
  constructor(
    private users: UsersService,
    private jwt: JwtService,
  ) {}

  async register(username: string, password: string, extras = {}) {
    const existing = await this.users.findByUsername(username);
    if (existing) throw new UnauthorizedException('User already exists');
    return this.users.create(username, password, extras);
  }

  async login(username: string, password: string) {
    const user = await this.users.findByUsername(username);
    if (!user) throw new UnauthorizedException('Invalid credentials');
    const ok = await this.users.validatePassword(user as any, password);
    if (!ok) throw new UnauthorizedException('Invalid credentials');
    const payload = { sub: (user as any).id, username: user.username };
    return { access_token: this.jwt.sign(payload) };
  }
}
