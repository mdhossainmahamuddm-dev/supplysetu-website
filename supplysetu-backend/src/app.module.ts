import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { PrismaModule } from './prisma/prisma.module';
import { AuthModule } from './auth/auth.module';
import { ProductsModule } from './products/products.module';
import { InquiriesModule } from './inquiries/inquiries.module';
import { AdminModule } from './admin/admin.module';
import { CategoriesModule } from './categories/categories.module';
@Module({imports:[ConfigModule.forRoot({isGlobal:true}),PrismaModule,AuthModule,ProductsModule,InquiriesModule,AdminModule,CategoriesModule]})
export class AppModule {}
