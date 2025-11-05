
import { IsInt, IsOptional, IsString } from 'class-validator';

export class UpdateMedicinesDto {
  @IsOptional() @IsString() name?: string;
  @IsOptional() @IsString() dosage?: string;
  @IsOptional() @IsInt()    stock?: number;
}
