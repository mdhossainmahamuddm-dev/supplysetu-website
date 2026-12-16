import {IsInt,IsOptional,IsString,Min} from 'class-validator';
export class CreateProductDto {
 @IsString() name:string; @IsOptional() @IsString() nameBn?:string;
 @IsString() slug:string; @IsString() categoryId:string;
 @IsOptional() @IsString() description?:string;
 @IsOptional() @IsString() descriptionBn?:string;
}
export class CreateOfferDto {
 @IsString() productId:string; @IsInt() @Min(1) minPrice:number;
 @IsInt() @Min(1) maxPrice:number; @IsInt() @Min(1) moq:number;
 @IsOptional() @IsInt() @Min(0) stockQty?:number;
 @IsOptional() @IsString() leadTime?:string;
}
