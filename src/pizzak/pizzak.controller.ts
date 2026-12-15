import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { PizzakService } from './pizzak.service.js';
import { CreatePizzakDto } from './dto/create-pizzak.dto.js';
import { UpdatePizzakDto } from './dto/update-pizzak.dto.js';

@Controller('pizzak')
export class PizzakController {
  constructor(private readonly pizzakService: PizzakService) {}

  @Post()
  create(@Body() createPizzakDto: CreatePizzakDto) {
    return this.pizzakService.create(createPizzakDto);
  }

  @Get()
  findAll() {
    return this.pizzakService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.pizzakService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updatePizzakDto: UpdatePizzakDto) {
    return this.pizzakService.update(+id, updatePizzakDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.pizzakService.remove(+id);
  }
}
