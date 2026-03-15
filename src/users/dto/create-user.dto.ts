import { IsString, IsEmail, IsEnum, IsOptional, MinLength } from "class-validator";
import { Role } from "../../../generated/prisma/client.js";

export class CreateUserDto {
    @IsString()
    name: string;

    @IsEmail()
    email: string;

    @IsString()
    @MinLength(6)
    password: string;

    @IsOptional()
    @IsEnum(Role)
    role?: Role;
}