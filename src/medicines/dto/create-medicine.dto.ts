
import { IsInt, IsOptional, IsString, IsObject } from 'class-validator';

export class CreateMedicineDto {
  @IsString() name: string;
  @IsString() dosage: string;

  @IsOptional() @IsInt() stock?: number;
  @IsOptional() @IsObject() qrData?: Record<string, any>;

  @IsOptional() @IsInt() patientId?: number;
  @IsOptional() @IsInt() caregiverId?: number;
}
