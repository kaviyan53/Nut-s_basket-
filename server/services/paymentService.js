import Razorpay from 'razorpay';
import dotenv from 'dotenv';

dotenv.config();

const key_id = process.env.RAZORPAY_KEY_ID;
const key_secret = process.env.RAZORPAY_KEY_SECRET;

if (!key_id || !key_secret) {
    throw new Error('RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET must be defined in .env');
}

const razorpay = new Razorpay({
    key_id,
    key_secret,
});

export const createRazorpayOrder = async (amount, currency, receipt) => {
    try {
        const options = {
            amount: amount * 100, // Razorpay works in smallest currency unit
            currency,
            receipt,
        };
        const order = await razorpay.orders.create(options);
        return order;
    } catch (error) {
        throw error;
    }
};
