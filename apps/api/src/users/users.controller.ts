import { Controller, Get, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { CurrentUser } from '../common/current-user.decorator';
import type { AuthenticatedUser } from '../common/authenticated-user.type';
import { UsersService } from './users.service';
@Controller('users') export class UsersController { constructor(private users:UsersService){} @UseGuards(JwtAuthGuard) @Get('me') me(@CurrentUser() u:AuthenticatedUser){return this.users.me(u.id)} }
