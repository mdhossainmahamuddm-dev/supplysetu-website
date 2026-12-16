import {Controller,Get,Param,Patch,Query,UseGuards} from '@nestjs/common';
import {AdminService} from './admin.service';
import {JwtAuthGuard} from '../auth/jwt-auth.guard';
import {RolesGuard} from '../auth/roles.guard';
import {Roles} from '../auth/roles.decorator';
@Controller('admin') @UseGuards(JwtAuthGuard,RolesGuard) @Roles('ADMIN')
export class AdminController {
 constructor(private admin:AdminService){}
 @Get('overview') overview(){return this.admin.overview();}
 @Get('suppliers/pending') pendingSuppliers(){return this.admin.pendingSuppliers();}
 @Patch('suppliers/:id/review') reviewSupplier(@Param('id') id:string,@Query('approve') a:string){return this.admin.reviewSupplier(id,a==='true');}
 @Get('products/pending') pendingProducts(){return this.admin.pendingProducts();}
 @Patch('products/:id/review') reviewProduct(@Param('id') id:string,@Query('approve') a:string){return this.admin.reviewProduct(id,a==='true');}
 @Get('offers/pending') pendingOffers(){return this.admin.pendingOffers();}
 @Patch('offers/:id/review') reviewOffer(@Param('id') id:string,@Query('approve') a:string){return this.admin.reviewOffer(id,a==='true');}
}
