import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PrismaService } from './prisma/prisma.service';
import { UsersModule } from './users/users.module';
import { MedicinesModule } from './medicines/medicines.module';

@Module({
  imports: [UsersModule, MedicinesModule],
  controllers: [AppController],
  providers: [AppService, PrismaService],
})
export class AppModule {}
