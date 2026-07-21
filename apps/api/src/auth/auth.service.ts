import { ConflictException, Injectable, UnauthorizedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import { hash, verify } from '@node-rs/argon2';
import { createHash, randomBytes } from 'node:crypto';
import { prisma, type User } from '@botmatic/database';
import { LoginDto } from './dto/login.dto';
import { RegisterDto } from './dto/register.dto';

@Injectable()
export class AuthService {
 private accessTtl=900; private refreshTtl=2592000;
 constructor(private jwt:JwtService, private config:ConfigService){}
 async register(dto:RegisterDto){ if(await prisma.user.findUnique({where:{email:dto.email},select:{id:true}})) throw new ConflictException('An account with this email already exists'); const user=await prisma.user.create({data:{email:dto.email,firstName:dto.firstName?.trim()||null,lastName:dto.lastName?.trim()||null,passwordHash:await hash(dto.password),status:'ACTIVE'}}); return {user:this.publicUser(user),tokens:await this.createSession(user)}; }
 async login(dto:LoginDto){ const user=await prisma.user.findUnique({where:{email:dto.email}}); if(!user?.passwordHash||user.status!=='ACTIVE'||!(await verify(user.passwordHash,dto.password))) throw new UnauthorizedException('Invalid email or password'); return {user:this.publicUser(user),tokens:await this.createSession(user)}; }
 async refresh(token:string){ const session=await prisma.session.findUnique({where:{refreshToken:this.hashToken(token)},include:{user:true}}); if(!session||session.revokedAt||session.expiresAt<=new Date()||session.user.status!=='ACTIVE') throw new UnauthorizedException('Refresh token is invalid or expired'); await prisma.session.update({where:{id:session.id},data:{revokedAt:new Date()}}); return this.createSession(session.user); }
 async logout(token:string){ await prisma.session.updateMany({where:{refreshToken:this.hashToken(token),revokedAt:null},data:{revokedAt:new Date()}}); return {success:true}; }
 private async createSession(user:User){ const raw=randomBytes(48).toString('base64url'); const session=await prisma.session.create({data:{userId:user.id,refreshToken:this.hashToken(raw),expiresAt:new Date(Date.now()+this.refreshTtl*1000)}}); const secret=this.config.get<string>('JWT_ACCESS_SECRET'); if(!secret) throw new Error('JWT_ACCESS_SECRET is required'); const accessToken=await this.jwt.signAsync({sub:user.id,email:user.email,sid:session.id},{secret,expiresIn:this.accessTtl}); return {accessToken,refreshToken:raw,accessTokenExpiresIn:this.accessTtl,refreshTokenExpiresIn:this.refreshTtl}; }
 private hashToken(t:string){ return createHash('sha256').update(t).digest('hex'); }
 private publicUser(u:User){ return {id:u.id,email:u.email,firstName:u.firstName,lastName:u.lastName,status:u.status,createdAt:u.createdAt}; }
}
