import crypto from 'crypto';
import Order from '../models/orderModel.js';
import { createRazorpayOrder } from '../services/paymentService.js';

export const createOrder = async (req, res) => {
    try {
        const { amount, currency, receipt } = req.body;
        console.log('Creating order:', { amount, currency, receipt });

        const order = await createRazorpayOrder(amount, currency, receipt);
        console.log('Razorpay order created:', order);

        const newOrder = new Order({
            amount,
            currency,
            receipt,
            orderId: order.id,
            status: 'created',
        });

        const savedOrder = await newOrder.save();
        console.log('Order saved to DB:', savedOrder);

        res.status(201).json(order);
    } catch (error) {
        console.error('Error creating order:', error);
        res.status(500).json({ message: 'Something went wrong', error: error.message });
    }
};

export const verifyPayment = async (req, res) => {
    try {
        const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body;

        const body = razorpay_order_id + '|' + razorpay_payment_id;

        const expectedSignature = crypto
            .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET)
            .update(body.toString())
            .digest('hex');

        if (expectedSignature === razorpay_signature) {
            const order = await Order.findOne({ orderId: razorpay_order_id });
            if (order) {
                order.status = 'paid';
                order.paymentId = razorpay_payment_id;
                order.signature = razorpay_signature;
                await order.save();
            }
            res.status(200).json({ message: 'Payment verified successfully' });
        } else {
            res.status(400).json({ message: 'Invalid signature' });
        }
    } catch (error) {
        console.error('Error verifying payment:', error);
        res.status(500).json({ message: 'Something went wrong', error: error.message });
    }
};
