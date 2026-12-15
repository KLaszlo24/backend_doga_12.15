import { PartialType } from '@nestjs/mapped-types';
import { CreatePizzakDto } from './create-pizzak.dto.js';

export class UpdatePizzakDto extends PartialType(CreatePizzakDto) {}
