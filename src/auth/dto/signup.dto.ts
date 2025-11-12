import { ApiProperty } from "@nestjs/swagger";
import { IsEmail, IsNotEmpty, IsString, Matches, MinLength } from "class-validator"

export class SignupDto {
    @ApiProperty()
    @IsNotEmpty({ message: 'Username is required' })
    @IsString()
    username: string
    @ApiProperty({
        example: 'P@ssword123!',
        description:
            'Password must be at least 8 characters long, contain uppercase, lowercase, number, and special character.',
    })
    @IsNotEmpty({ message: 'Password is required' })
    @MinLength(8, { message: 'Password must be at least 8 characters long.' })
    @Matches(/(?=.*[A-Z])/, {
        message: 'Password must contain at least one uppercase letter.',
    })
    @Matches(/(?=.*[a-z])/, {
        message: 'Password must contain at least one lowercase letter.',
    })
    @Matches(/(?=.*\d)/, {
        message: 'Password must contain at least one number.',
    })
    @Matches(/(?=.*[!@#$%^&*])/, {
        message: 'Password must contain at least one special character.',
    })
    password: string;
    @ApiProperty({
        example: 'john@example.com',
        description: 'User email address',
    })
    @IsEmail({}, { message: 'Please provide a valid email address' })
    @IsNotEmpty({ message: "Email is required" })
    email: string;
}