import { Module } from '@nestjs/common';
import { PizzakService } from './pizzak.service.js';
import { PizzakController } from './pizzak.controller.js';
import { PrismaModule } from '../prisma/prisma.module.js';

@Module({
  imports: [PrismaModule],
  controllers: [PizzakController],
  providers: [PizzakService],
})
export class PizzakModule {}
