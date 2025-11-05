
import { IsBoolean, IsOptional, IsString, IsInt } from 'class-validator';

export class CreateReminderDto {
  @IsString() time: string;     
  @IsString() days: string;      
  @IsOptional() @IsString() label?: string;
  @IsOptional() @IsBoolean() repeat?: boolean;
  @IsInt() medicineId: number;
}
