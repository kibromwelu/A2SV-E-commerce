import { BadRequestException, ConflictException, HttpException, Injectable, UnauthorizedException } from '@nestjs/common';
import { SignupDto } from './dto/signup.dto';
import { PrismaService } from 'src/prisma/prisma.service';
import { SignupResponse } from './response/signup.response';
import * as bcrypt from 'bcryptjs';
import { LoginDto } from './dto';
import { JwtService } from '@nestjs/jwt';
@Injectable()
export class AuthService {
    constructor(private readonly prisma: PrismaService, private jwtService: JwtService) { }
    async signup(data: SignupDto): Promise<SignupResponse> {
        try {
            let { username, email, password } = data;
            let existingUser = await this.prisma.user.findFirst({
                where: {
                    OR: [
                        { username }, { email }
                    ]
                }
            })
            if (existingUser) {
                const errorMessages: string[] = []
                if (existingUser.email == email) {
                    errorMessages.push("Email already in use.")
                }
                if (existingUser.username == username) {
                    errorMessages.push("Username already in use.")
                }
                console.log(errorMessages);
                throw new ConflictException({
                    success: false,
                    message: "User exists",
                    errors: errorMessages
                })
            }

            let hashedPassword = await bcrypt.hash(password, 10);
            await this.prisma.user.create({ data: { username, email, password: hashedPassword } });
            return {
                success: true,
                message: "Registered successfully",
                errors: []
            }
        } catch (error) {
            console.log(error.message);
            throw new HttpException(error.message, error.status || 500)
        }
    }

    async login(data: LoginDto) {
        try {
            let { username, password } = data;
            let user = await this.prisma.user.findUnique({ where: { username } });
            if (!user) {
                throw new UnauthorizedException("Invalid credentials")
            }
            const isPasswordCorrect = await bcrypt.compare(password, user.password,);
            if (!isPasswordCorrect) {
                throw new UnauthorizedException("Invalid credentials")
            }

            let token = await this.jwtService.sign({ id: user.id, username: user.username, role: user.role });
            return {
                success: true,
                message: "Signed in successfully",
                accessToken: token,
                errors: []
            }
        } catch (error) {
            throw new HttpException(error.message, error.status || 500)
        }
    }

}
