import { Injectable } from '@nestjs/common';
import { CreatePizzakDto } from './dto/create-pizzak.dto.js';
import { UpdatePizzakDto } from './dto/update-pizzak.dto.js';
import { PrismaService } from '../prisma/prisma.service.js';

@Injectable()
export class PizzakService {
   
  constructor(private readonly db: PrismaService){}

  create(createPizzakDto: CreatePizzakDto) {
    return this.db.pizza.create({data: createPizzakDto})
  }

  findAll() {
    return this.db.pizza.findMany()
  }

  findOne(id: number) {
    return this.db.pizza.findUniqueOrThrow({where:{id}})
  }

  update(id: number, updatePizzakDto: UpdatePizzakDto) {
    return  this.db.pizza.update({
      data: updatePizzakDto,
      where: {id}
    })
  }

  remove(id: number) {
    return this.db.pizza.delete({where: {id}})
  }
}
