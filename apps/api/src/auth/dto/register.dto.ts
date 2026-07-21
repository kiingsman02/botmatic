import { Transform } from 'class-transformer';
import { IsEmail, IsOptional, IsString, MaxLength, MinLength } from 'class-validator';
export class RegisterDto {
 @Transform(({value})=>String(value).trim().toLowerCase()) @IsEmail() email!: string;
 @IsString() @MinLength(10) @MaxLength(128) password!: string;
 @IsOptional() @IsString() @MaxLength(80) firstName?: string;
 @IsOptional() @IsString() @MaxLength(80) lastName?: string;
}
