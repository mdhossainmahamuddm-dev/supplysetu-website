import {Module} from '@nestjs/common';
import {JwtModule} from '@nestjs/jwt';
import {ConfigService} from '@nestjs/config';
import {AuthController} from './auth.controller';
import {AuthService} from './auth.service';
import {JwtAuthGuard} from './jwt-auth.guard';
import {RolesGuard} from './roles.guard';
@Module({imports:[JwtModule.registerAsync({inject:[ConfigService],useFactory:(c:ConfigService)=>({secret:c.get<string>('JWT_SECRET'),signOptions:{expiresIn:c.get<string>('JWT_EXPIRES_IN')??'1d'}})})],controllers:[AuthController],providers:[AuthService,JwtAuthGuard,RolesGuard],exports:[JwtModule,JwtAuthGuard,RolesGuard]})
export class AuthModule {}
