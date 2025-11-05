import { IsOptional, IsString } from 'class-validator';

export class UpdateUserDto {
     @IsOptional() @IsString() name?: string;
     @IsOptional() @IsString() bio?: string;
     @IsOptional() @IsString() gender?: string;
     @IsOptional() @IsString() photoUrl?: string;
}