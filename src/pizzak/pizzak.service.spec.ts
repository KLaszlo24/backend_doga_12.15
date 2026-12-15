import { Test, TestingModule } from '@nestjs/testing';
import { PizzakService } from './pizzak.service.js';

describe('PizzakService', () => {
  let service: PizzakService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [PizzakService],
    }).compile();

    service = module.get<PizzakService>(PizzakService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
