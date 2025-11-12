import { Body, Controller, Get, Post, UseGuards } from '@nestjs/common';
import { OrderService } from './order.service';
import { ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { JwtGuard } from 'src/common/guards';
import { CreateOrderDto } from './dto';
import { CurrentUserId } from 'src/common/decorators';

@Controller('orders')
export class OrderController {
    constructor(private readonly orderService: OrderService) { }

    @Post('/')
    @ApiOperation({
        summary: 'Place new order',
        description: 'This endpoint is used by users to order products'
    })
    @ApiBearerAuth()
    @UseGuards(JwtGuard)
    async createOrder(@Body() data: CreateOrderDto, @CurrentUserId() userId: string) {
        return await this.orderService.createOrder(userId, data)
    }

    @Get('/')
    @ApiOperation({
        summary: 'Get user orders',
        description: "This endpoint is used to retrieve users' orders"
    })
    @ApiBearerAuth()
    @UseGuards(JwtGuard)
    async getMyOrders(@CurrentUserId() userId: string) {
        return await this.orderService.getMyOrders(userId)
    }
}
