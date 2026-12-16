import {IsInt,IsOptional,IsString,Min} from 'class-validator';
export class CreateInquiryDto {
 @IsString() productId:string; @IsInt() @Min(1) quantity:number;
 @IsOptional() @IsString() deliveryLocation?:string; @IsOptional() @IsString() note?:string;
}
export class CreateQuoteDto {
 @IsString() inquiryId:string; @IsInt() @Min(1) unitPrice:number;
 @IsOptional() @IsInt() @Min(0) deliveryCharge?:number;
 @IsOptional() @IsString() validityNote?:string;
}
