import {ForbiddenException,Injectable,NotFoundException} from '@nestjs/common';
import {PrismaService} from '../prisma/prisma.service';
import {CreateInquiryDto,CreateQuoteDto} from './dto';
@Injectable()
export class InquiriesService {
 constructor(private prisma:PrismaService){}
 async create(dto:CreateInquiryDto,userId:string){
  const product=await this.prisma.product.findFirst({where:{id:dto.productId,status:'PUBLISHED'}});
  if(!product)throw new NotFoundException('Product not found');
  const buyer=await this.prisma.buyerProfile.findUnique({where:{userId}});
  if(!buyer)throw new ForbiddenException('Buyer profile required');
  return this.prisma.inquiry.create({data:{buyerId:buyer.id,productId:product.id,quantity:dto.quantity,
   deliveryLocation:dto.deliveryLocation,note:dto.note,status:'NEW'},
   select:{id:true,productId:true,quantity:true,deliveryLocation:true,status:true,createdAt:true}});
 }
 async buyerInquiries(userId:string){
  const buyer=await this.prisma.buyerProfile.findUnique({where:{userId}});
  if(!buyer)throw new ForbiddenException('Buyer profile required');
  return this.prisma.inquiry.findMany({where:{buyerId:buyer.id},
   select:{id:true,quantity:true,deliveryLocation:true,status:true,createdAt:true,
    product:{select:{name:true,nameBn:true}},
    quotations:{select:{id:true,unitPrice:true,deliveryCharge:true,status:true,createdAt:true}}},
   orderBy:{createdAt:'desc'}});
 }
 async adminInquiries(){
  return this.prisma.inquiry.findMany({where:{status:{in:['NEW','REVIEWING']}},select:{id:true,quantity:true,deliveryLocation:true,note:true,status:true,createdAt:true,product:{select:{name:true,nameBn:true}},buyer:{select:{user:{select:{name:true,email:true,phone:true}},businessName:true}}},orderBy:{createdAt:'asc'}});
 }
 async createQuote(dto:CreateQuoteDto,adminId:string){
  const inquiry=await this.prisma.inquiry.findUnique({where:{id:dto.inquiryId}});
  if(!inquiry)throw new NotFoundException('Inquiry not found');
  const quote=await this.prisma.quotation.create({data:{inquiryId:inquiry.id,preparedById:adminId,
   unitPrice:dto.unitPrice,deliveryCharge:dto.deliveryCharge??0,validityNote:dto.validityNote,status:'SENT'},
   select:{id:true,inquiryId:true,unitPrice:true,deliveryCharge:true,status:true}});
  await this.prisma.inquiry.update({where:{id:inquiry.id},data:{status:'QUOTED'}});
  return quote;
 }
}
