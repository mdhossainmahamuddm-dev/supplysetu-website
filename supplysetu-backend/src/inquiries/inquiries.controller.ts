import {Body,Controller,Get,Post,Req,UseGuards} from '@nestjs/common';
import {InquiriesService} from './inquiries.service';
import {CreateInquiryDto,CreateQuoteDto} from './dto';
import {JwtAuthGuard} from '../auth/jwt-auth.guard';
import {RolesGuard} from '../auth/roles.guard';
import {Roles} from '../auth/roles.decorator';
@Controller() @UseGuards(JwtAuthGuard,RolesGuard)
export class InquiriesController {
 constructor(private inquiries:InquiriesService){}
 @Post('inquiries') @Roles('BUYER')
 create(@Body() dto:CreateInquiryDto,@Req() req:any){return this.inquiries.create(dto,req.user.sub);}
 @Get('buyer/inquiries') @Roles('BUYER')
 mine(@Req() req:any){return this.inquiries.buyerInquiries(req.user.sub);}
 @Get('admin/inquiries') @Roles('ADMIN')
 adminInquiries(){return this.inquiries.adminInquiries();}
 @Post('admin/quotations') @Roles('ADMIN')
 quote(@Body() dto:CreateQuoteDto,@Req() req:any){return this.inquiries.createQuote(dto,req.user.sub);}
}
