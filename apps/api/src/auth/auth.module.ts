import { Module } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtModule } from '@nestjs/jwt';
import { PassportModule } from '@nestjs/passport';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';
import { JwtStrategy } from './jwt.strategy';
@Module({imports:[PassportModule.register({defaultStrategy:'jwt'}),JwtModule.registerAsync({inject:[ConfigService],useFactory:(c:ConfigService)=>{const secret=c.get<string>('JWT_ACCESS_SECRET');if(!secret)throw new Error('JWT_ACCESS_SECRET is required');return{secret}}})],controllers:[AuthController],providers:[AuthService,JwtStrategy],exports:[PassportModule,JwtModule]})
export class AuthModule {}
