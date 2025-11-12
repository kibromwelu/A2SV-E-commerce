import { ApiProperty } from "@nestjs/swagger";
import { IsArray, IsBoolean, IsString } from "class-validator";

export class SignupResponse {
    @ApiProperty()
    @IsBoolean()
    success: boolean
    @ApiProperty()
    @IsString()
    message: string
    // @ApiProperty({ nullable: true })
    // Object: null
    @ApiProperty()
    @IsArray()
    errors: String[]


}