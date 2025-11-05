import { from } from "rxjs";
import { IsEmail, IsEnum, IsNotEmpty, IsOptional, IsString } from 'class-validator';

export class CreateUserDto {
    @IsString()
    @IsNotEmpty()
    name: string;


     @IsEmail()
     email: string;

     @IsEnum(['CUIDADOR', 'PACIENTE'])
     role: 'CUIDADOR' | 'PACIENTE';

     @IsOptional()
     @IsString()
     gender?: string;

     @IsOptional()
     @IsString()
     bio?: string;

     @IsOptional()
     @IsString()
     photoUrl?: string;
}