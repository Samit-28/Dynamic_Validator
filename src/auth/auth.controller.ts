/* eslint-disable @typescript-eslint/no-unsafe-member-access */
/* eslint-disable @typescript-eslint/no-unsafe-assignment */
/* eslint-disable @typescript-eslint/no-unsafe-argument */
import {
  Controller,
  Post,
  Body,
  Get,
  UseGuards,
  Request,
} from '@nestjs/common';
import { AuthService } from './auth.service';
import { validatePayload } from '../common/dynamic-validator';
import { JwtGuard } from './jwt.guard';

@Controller('auth')
export class AuthController {
  constructor(private auth: AuthService) {}

  @Post('register')
  async register(@Body() body: any) {
    const schema = {
      username: 'string',
      password: 'string',
      email: 'string',
      age: 'numericString',
    } as const;

    validatePayload(body, schema as any);

    const extras: any = {};
    if (body.email) extras.email = body.email;
    if (body.age) extras.age = Number(body.age);

    const user = await this.auth.register(body.username, body.password, extras);
    return { message: 'Registered', user };
  }

  @Post('login')
  async login(@Body() body: any) {
    validatePayload(body, { username: 'string', password: 'string' });
    return this.auth.login(body.username, body.password);
  }

  @Get('profile')
  @UseGuards(JwtGuard)
  profile(@Request() req: any) {
    return { message: 'Protected profile', user: req.user };
  }
}
