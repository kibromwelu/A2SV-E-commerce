import { BadRequestException, HttpException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateOrderDto } from './dto';

@Injectable()
export class OrderService {
    constructor(private readonly prisma: PrismaService) { }

    async createOrder(userId: string, dto: CreateOrderDto) {
        try {
            return this.prisma.$transaction(
                async (tx) => {
                    let totalPrice = 0;

                    for (const item of dto.items) {
                        const product = await tx.product.findUnique({
                            where: { id: item.productId },
                        });

                        if (!product) {
                            throw new NotFoundException(`Product with ID ${item.productId} not found.`);
                        }

                        if (product.stock < item.quantity) {
                            throw new BadRequestException(`Insufficient stock for product: ${product.name}`);
                        }

                        // Decrease product stock
                        await tx.product.update({
                            where: { id: item.productId },
                            data: { stock: product.stock - item.quantity },
                        });

                        totalPrice += product.price * item.quantity;
                    }

                    // Create Order
                    const order = await tx.order.create({
                        data: {
                            userId,
                            totalPrice,
                            description: 'User order',
                            orderItems: {
                                create: dto.items.map((item) => ({
                                    productId: item.productId,
                                    quantity: item.quantity,
                                })),
                            },
                        },
                        include: {
                            orderItems: {
                                select: {
                                    orderId: true,
                                    quantity: true,
                                    product: {
                                        select: {
                                            id: true,
                                            name: true,
                                            price: true
                                        }
                                    },
                                },
                            },
                        },
                    });

                    return order;
                });
        } catch (error) {
            throw new HttpException(error.message, error.status || 500)

        }
    }

    async getMyOrders(userId: string) {
        try {
            let orders = await this.prisma.order.findMany({
                where: { userId },
                select: {
                    id: true,
                    totalPrice: true,
                    status: true,
                    description: true,
                    orderItems: {
                        select: {
                            quantity: true,
                            product: {
                                select: {
                                    id: true,
                                    name: true,
                                    price: true
                                }
                            }
                        }
                    }
                }
            })
            return {
                success: true,
                message: 'Orders retrieved successfully',
                orders,

            }
        } catch (error) {
            throw new HttpException(error.message, error.status || 500)
        }
    }
}
