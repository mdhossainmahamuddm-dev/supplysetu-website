import {CanActivate,ExecutionContext,Injectable,UnauthorizedException} from '@nestjs/common';
import {JwtService} from '@nestjs/jwt';
@Injectable()
export class JwtAuthGuard implements CanActivate {
 constructor(private jwt:JwtService){}
 canActivate(ctx:ExecutionContext):boolean{
  const req=ctx.switchToHttp().getRequest(); const h=req.headers.authorization as string|undefined;
  if(!h?.startsWith('Bearer ')) throw new UnauthorizedException('Bearer token required');
  try{req.user=this.jwt.verify(h.slice(7));return true;}catch{throw new UnauthorizedException('Invalid or expired token');}
 }
}
