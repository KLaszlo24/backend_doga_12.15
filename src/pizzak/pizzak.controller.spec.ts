import { Test, TestingModule } from '@nestjs/testing';
import { PizzakController } from './pizzak.controller.js';
import { PizzakService } from './pizzak.service.js';

describe('PizzakController', () => {
  let controller: PizzakController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [PizzakController],
      providers: [PizzakService],
    }).compile();

    controller = module.get<PizzakController>(PizzakController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
