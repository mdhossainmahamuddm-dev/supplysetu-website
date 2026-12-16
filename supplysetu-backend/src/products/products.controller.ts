import {Body,Controller,Get,Param,Post,Query,Req,UseGuards} from '@nestjs/common';
import {ProductsService} from './products.service';
import {CreateOfferDto,CreateProductDto} from './dto';
import {JwtAuthGuard} from '../auth/jwt-auth.guard';
import {RolesGuard} from '../auth/roles.guard';
import {Roles} from '../auth/roles.decorator';
@Controller('products')
export class ProductsController {
 constructor(private products:ProductsService){}
 @Get() list(@Query('categoryId') c?:string,@Query('search') s?:string){return this.products.list(c,s);}
 @Get(':id') getOne(@Param('id') id:string){return this.products.getPublicProduct(id);}
 @Post() @UseGuards(JwtAuthGuard,RolesGuard) @Roles('SUPPLIER','ADMIN')
 create(@Body() dto:CreateProductDto,@Req() req:any){return this.products.create(dto,req.user.sub);}
 @Post('offers') @UseGuards(JwtAuthGuard,RolesGuard) @Roles('SUPPLIER')
 createOffer(@Body() dto:CreateOfferDto,@Req() req:any){return this.products.createOffer(dto,req.user.sub);}
}
