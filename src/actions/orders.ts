'use server';

import type { Order, User } from '@/generated/prisma';
import type { OrderStatusFormState, ProductInOrder } from '@/utils/types';

import { v4 as uuidv4 } from 'uuid';

import prisma from '@/lib/prisma';
import { validateOrderStatus } from '@/utils/helpers';

import { getUserInfo } from './users';

const getAllOrders = async () => {
  try {
    const orders = await prisma.order.findMany();

    return orders;
  } catch (error) {
    console.error('Error while fetching all orders:', error);

    return [];
  }
};

const getOrdersForOwner = async (userId: string | undefined) => {
  if (!userId) {
    return [];
  }

  try {
    const orders = await prisma.order.findMany({
      where: {
        customerId: userId
      }
    });

    return orders;
  } catch (error) {
    console.error('Error while fetching orders for user:', error);
    return [];
  }
};

const createOrder = async ({
  products,
  totalAmount,
  userId
}: {
  products: ProductInOrder[];
  userId: string;
  totalAmount: number;
}) => {
  try {
    // Create the order
    const order = await prisma.order.create({
      data: {
        number: uuidv4(),
        products,
        customerId: userId,
        totalAmount,
        status: 'NEW' // Set default status
      }
    });

    // Update the countInStock of each product based on the qty value
    for (const product of products) {
      await prisma.product.update({
        where: { id: product.id },
        data: {
          countInStock: {
            decrement: product.qty
          }
        }
      });
    }

    // Update the user's orders relationship
    await prisma.user.update({
      where: { id: userId },
      data: {
        orders: {
          connect: { id: order.id }
        }
      }
    });

    return { success: true, orderId: order.id };
  } catch (error) {
    console.error('Error while creating order:', error);
    return { success: false };
  }
};

const getOrderByIdAndOwner = async (
  orderId: string,
  userId: string | undefined
): Promise<(Order & { customer: User | null }) | null> => {
  if (!userId) {
    return null;
  }

  try {
    const order = await prisma.order.findFirst({
      where: {
        id: orderId,
        customerId: userId
      }
    });

    if (!order) {
      return null;
    }

    const user = await getUserInfo(userId);

    return { ...(order as Order), customer: user };
  } catch (error) {
    console.error('Error while fetching order for user:', error);

    return null;
  }
};

const deleteOrderByOwner = async ({
  orderId,
  products,
  userId
}: {
  orderId: string;
  userId: string | undefined;
  products: ProductInOrder[];
}) => {
  if (!userId) {
    return { success: false };
  }

  try {
    // Use a transaction to ensure atomicity
    await prisma.$transaction(async (tx) => {
      // First, verify the order exists and belongs to the user
      const order = await tx.order.findFirst({
        where: {
          id: orderId,
          customerId: userId
        }
      });

      if (!order) {
        throw new Error('Order not found or access denied');
      }

      // Update countInStock for each product in the order
      for (const { id: productId, qty } of products) {
        await tx.product.update({
          where: { id: productId },
          data: {
            countInStock: {
              increment: qty
            }
          }
        });
      }

      // Delete the order directly by ID (since we've already verified ownership)
      await tx.order.delete({
        where: {
          id: orderId
        }
      });
    });

    return { success: true };
  } catch (error) {
    console.error('Error while deleting order by owner:', error);
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error'
    };
  }
};

const changeOrderStatus = async (
  id: string | undefined,
  status: string | undefined
): Promise<OrderStatusFormState> => {
  if (!status || typeof status !== 'string') {
    return { error: 'Status can not be empty' };
  }

  if (!id || typeof id !== 'string') {
    return { error: 'Order ID is required' };
  }

  // Only allow valid statuses
  const validStatus = validateOrderStatus(status);
  if (!validStatus) {
    return {
      error: 'Invalid status'
    };
  }

  try {
    await prisma.order.update({
      where: { id },
      data: { status }
    });

    return { success: true };
  } catch (error) {
    console.error('Error updating order status:', error);
    return {
      error:
        error instanceof Error ? error.message : 'Failed to update order status'
    };
  }
};

export {
  getAllOrders,
  getOrdersForOwner,
  createOrder,
  getOrderByIdAndOwner,
  deleteOrderByOwner,
  changeOrderStatus
};
