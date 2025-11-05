import { IsEmail, IsInt, IsNotEmpty, IsOptional, IsString, Min } from 'class-validator';

export class CreatePatientDto {
  @IsString() @IsNotEmpty() name: string;
  @IsEmail() email: string;

  @IsOptional() @IsString() gender?: string;
  @IsOptional() @IsString() bio?: string;

  // cuidador que lo invita (opcional)
  @IsOptional() @IsInt() @Min(1) caregiverId?: number;
}
