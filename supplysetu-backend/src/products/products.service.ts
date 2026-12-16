import {ForbiddenException,Injectable,NotFoundException} from '@nestjs/common';
import {PrismaService} from '../prisma/prisma.service';
import {CreateOfferDto,CreateProductDto} from './dto';
@Injectable()
export class ProductsService {
 constructor(private prisma:PrismaService){}
 list(categoryId?:string,search?:string){
  return this.prisma.product.findMany({where:{status:'PUBLISHED',...(categoryId?{categoryId}:{}),
   ...(search?{OR:[{name:{contains:search,mode:'insensitive'}},{nameBn:{contains:search,mode:'insensitive'}}]}:{})},
   select:{id:true,name:true,nameBn:true,slug:true,description:true,descriptionBn:true,
    category:{select:{name:true,nameBn:true}},images:{select:{url:true,alt:true},take:5},
    offers:{where:{status:'APPROVED',supplier:{status:'ACTIVE'}},
     select:{minPrice:true,maxPrice:true,moq:true,stockQty:true}}},
   orderBy:{createdAt:'desc'}});
 }
 create(dto:CreateProductDto,userId:string){
  return this.prisma.product.create({data:{...dto,createdById:userId,status:'PENDING'},
   select:{id:true,name:true,slug:true,status:true}});
 }
 async createOffer(dto:CreateOfferDto,userId:string){
  const supplier=await this.prisma.supplierProfile.findUnique({where:{userId}});
  if(!supplier)throw new ForbiddenException('Supplier profile required');
  if(dto.maxPrice<dto.minPrice)throw new ForbiddenException('maxPrice must be >= minPrice');
  return this.prisma.supplierOffer.create({data:{...dto,supplierId:supplier.id,status:'PENDING'},
   select:{id:true,productId:true,minPrice:true,maxPrice:true,moq:true,status:true}});
 }
 async getPublicProduct(id:string){
  const p=await this.prisma.product.findFirst({where:{id,status:'PUBLISHED'},
   select:{id:true,name:true,nameBn:true,description:true,descriptionBn:true,
    category:{select:{name:true,nameBn:true}},images:{select:{url:true,alt:true}},
    offers:{where:{status:'APPROVED',supplier:{status:'ACTIVE'}},
     select:{minPrice:true,maxPrice:true,moq:true,stockQty:true,leadTime:true}}}});
  if(!p)throw new NotFoundException('Product not found'); return p;
 }
}
