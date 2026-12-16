import {Injectable,NotFoundException} from '@nestjs/common';
import {PrismaService} from '../prisma/prisma.service';
@Injectable()
export class AdminService {
 constructor(private prisma:PrismaService){}
 async overview(){
  const [products,suppliers,inquiries,pendingProducts,pendingOffers]=await Promise.all([
   this.prisma.product.count(),this.prisma.supplierProfile.count(),this.prisma.inquiry.count(),
   this.prisma.product.count({where:{status:'PENDING'}}),
   this.prisma.supplierOffer.count({where:{status:'PENDING'}})]);
  return {products,suppliers,inquiries,pendingProducts,pendingOffers};
 }
 pendingSuppliers(){return this.prisma.supplierProfile.findMany({where:{status:'PENDING'},select:{id:true,businessName:true,verificationStatus:true,user:{select:{name:true,email:true,phone:true}}},orderBy:{createdAt:'asc'}});}
 async reviewSupplier(id:string,approved:boolean){
  const supplier=await this.prisma.supplierProfile.findUnique({where:{id}});
  if(!supplier)throw new NotFoundException('Supplier not found');
  return this.prisma.supplierProfile.update({where:{id},data:{status:approved?'ACTIVE':'SUSPENDED',verificationStatus:approved?'VERIFIED':'REJECTED'},select:{id:true,businessName:true,status:true,verificationStatus:true}});
 }
 pendingProducts(){return this.prisma.product.findMany({where:{status:'PENDING'},
  select:{id:true,name:true,nameBn:true,slug:true,createdAt:true},orderBy:{createdAt:'asc'}});}
 async reviewProduct(id:string,approved:boolean){
  if(!await this.prisma.product.findUnique({where:{id}}))throw new NotFoundException('Product not found');
  return this.prisma.product.update({where:{id},data:{status:approved?'PUBLISHED':'REJECTED'},
   select:{id:true,name:true,status:true}});
 }
 pendingOffers(){return this.prisma.supplierOffer.findMany({where:{status:'PENDING'},
  select:{id:true,minPrice:true,maxPrice:true,moq:true,product:{select:{name:true,nameBn:true}}}});}
 async reviewOffer(id:string,approved:boolean){
  if(!await this.prisma.supplierOffer.findUnique({where:{id}}))throw new NotFoundException('Offer not found');
  return this.prisma.supplierOffer.update({where:{id},data:{status:approved?'APPROVED':'REJECTED'},
   select:{id:true,productId:true,status:true}});
 }
}
