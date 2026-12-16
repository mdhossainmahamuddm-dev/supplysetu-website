import {ConflictException,Injectable,UnauthorizedException} from '@nestjs/common';
import {JwtService} from '@nestjs/jwt';
import * as bcrypt from 'bcryptjs';
import {PrismaService} from '../prisma/prisma.service';
import {LoginDto,RegisterDto} from './dto';
@Injectable()
export class AuthService {
 constructor(private prisma:PrismaService,private jwt:JwtService){}
 async register(dto:RegisterDto){
  const email=dto.email.toLowerCase().trim();
  if(await this.prisma.user.findUnique({where:{email}}))throw new ConflictException('Email already registered');
  const passwordHash=await bcrypt.hash(dto.password,12);
  const user=await this.prisma.user.create({data:{email,passwordHash,name:dto.name,phone:dto.phone,role:dto.role,
   supplierProfile:dto.role==='SUPPLIER'?{create:{businessName:dto.businessName??dto.name}}:undefined,
   buyerProfile:dto.role==='BUYER'?{create:{businessName:dto.businessName}}:undefined},
   select:{id:true,email:true,name:true,role:true,status:true}});
  return this.token(user);
 }
 async login(dto:LoginDto){
  const u=await this.prisma.user.findUnique({where:{email:dto.email.toLowerCase().trim()}});
  if(!u||!(await bcrypt.compare(dto.password,u.passwordHash)))throw new UnauthorizedException('Invalid email or password');
  if(u.status!=='ACTIVE')throw new UnauthorizedException('Account is not active');
  return this.token({id:u.id,email:u.email,name:u.name,role:u.role,status:u.status});
 }
 private async token(u:{id:string;email:string;name:string;role:string;status:string}){
  return {accessToken:await this.jwt.signAsync({sub:u.id,email:u.email,name:u.name,role:u.role,status:u.status}),tokenType:'Bearer',
   user:{id:u.id,email:u.email,name:u.name,role:u.role,status:u.status}};
 }
}
