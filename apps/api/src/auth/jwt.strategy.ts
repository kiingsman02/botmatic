import { Injectable, UnauthorizedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';
import type { AuthenticatedUser } from '../common/authenticated-user.type';

type Payload={sub:string;email:string;sid:string};
@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
 constructor(config:ConfigService){ const secret=config.get<string>('JWT_ACCESS_SECRET'); if(!secret) throw new Error('JWT_ACCESS_SECRET is required'); super({jwtFromRequest:ExtractJwt.fromAuthHeaderAsBearerToken(),ignoreExpiration:false,secretOrKey:secret}); }
 validate(p:Payload):AuthenticatedUser{ if(!p.sub||!p.email||!p.sid) throw new UnauthorizedException('Invalid access token'); return {id:p.sub,email:p.email,sessionId:p.sid}; }
}
