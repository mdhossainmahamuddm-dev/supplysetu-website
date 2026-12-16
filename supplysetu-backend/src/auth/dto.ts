import {IsEmail,IsEnum,IsOptional,IsString,MinLength} from 'class-validator';
export class RegisterDto {
 @IsEmail() email:string;
 @IsString() @MinLength(8) password:string;
 @IsString() name:string;
 @IsOptional() @IsString() phone?:string;
 @IsEnum(['BUYER','SUPPLIER']) role:'BUYER'|'SUPPLIER';
 @IsOptional() @IsString() businessName?:string;
}
export class LoginDto {@IsEmail() email:string;@IsString() password:string;}
