import { Injectable, NotFoundException } from '@nestjs/common';
import { prisma } from '@botmatic/database';
@Injectable() export class UsersService { async me(id:string){ const user=await prisma.user.findUnique({where:{id},select:{id:true,email:true,firstName:true,lastName:true,status:true,emailVerified:true,createdAt:true,updatedAt:true}}); if(!user)throw new NotFoundException('User not found'); return user; } }
