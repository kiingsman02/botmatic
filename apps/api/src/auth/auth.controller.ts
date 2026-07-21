import { Body, Controller, HttpCode, HttpStatus, Post } from '@nestjs/common';
import { AuthService } from './auth.service';
import { LoginDto } from './dto/login.dto';
import { RefreshTokenDto } from './dto/refresh-token.dto';
import { RegisterDto } from './dto/register.dto';
@Controller('auth')
export class AuthController {
 constructor(private auth:AuthService){}
 @Post('register') register(@Body() dto:RegisterDto){return this.auth.register(dto)}
 @HttpCode(HttpStatus.OK) @Post('login') login(@Body() dto:LoginDto){return this.auth.login(dto)}
 @HttpCode(HttpStatus.OK) @Post('refresh') refresh(@Body() dto:RefreshTokenDto){return this.auth.refresh(dto.refreshToken)}
 @HttpCode(HttpStatus.OK) @Post('logout') logout(@Body() dto:RefreshTokenDto){return this.auth.logout(dto.refreshToken)}
}
