import { Body, Controller, HttpCode, HttpStatus, Post } from '@nestjs/common';
import { AuthService } from './auth.service';
import { SignupDto } from './dto/signup.dto';
import { ApiOperation, ApiResponse } from '@nestjs/swagger';
import { SignupResponse } from './response/signup.response';
import { LoginDto } from './dto';

@Controller('auth')
export class AuthController {
    constructor(private readonly authService: AuthService) { }

    @Post('/register')
    @ApiOperation({
        summary: 'Signup new user',
        description: "This endpoint is used to register a new user"
    })
    @ApiResponse({
        type: SignupResponse
    })
    async signup(@Body() data: SignupDto) {
        return await this.authService.signup(data)
    }

    @Post('/login')
    @HttpCode(HttpStatus.OK)
    async login(@Body() data: LoginDto) {
        return await this.authService.login(data)
    }
}
