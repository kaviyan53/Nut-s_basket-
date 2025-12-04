import React, { useState } from 'react';

interface PaymentButtonProps {
    amount: number;
    currency?: string;
    receipt?: string;
    onSuccess?: () => void;
    onError?: (error: any) => void;
}

const PaymentButton: React.FC<PaymentButtonProps> = ({
    amount,
    currency = 'INR',
    receipt = 'receipt_1',
    onSuccess,
    onError,
}) => {
    const [loading, setLoading] = useState(false);

    const handlePayment = async () => {
        setLoading(true);
        try {
            // 1. Create Order
            const response = await fetch('http://localhost:5000/api/payment/order', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ amount, currency, receipt }),
            });

            if (!response.ok) {
                throw new Error('Failed to create order');
            }

            const order = await response.json();

            // 2. Open Razorpay
            const options = {
                key: import.meta.env.VITE_RAZORPAY_KEY_ID, // Fetch from env
                amount: order.amount,
                currency: order.currency,
                name: "Nut's Basket",
                description: 'Premium Membership',
                image: 'https://images.unsplash.com/photo-1599579165146-d41868543089?w=200&h=200&fit=crop', // Nut's Basket Logo placeholder
                order_id: order.id,
                handler: async function (response: any) {
                    // 3. Verify Payment
                    try {
                        const verifyResponse = await fetch('http://localhost:5000/api/payment/verify', {
                            method: 'POST',
                            headers: {
                                'Content-Type': 'application/json',
                            },
                            body: JSON.stringify({
                                razorpay_order_id: response.razorpay_order_id,
                                razorpay_payment_id: response.razorpay_payment_id,
                                razorpay_signature: response.razorpay_signature,
                            }),
                        });

                        if (verifyResponse.ok) {
                            alert('Payment Successful!');
                            if (onSuccess) onSuccess();
                        } else {
                            alert('Payment Verification Failed');
                            if (onError) onError(new Error('Verification failed'));
                        }
                    } catch (error) {
                        console.error('Verification Error:', error);
                        alert('Payment Verification Error');
                        if (onError) onError(error);
                    }
                },
                prefill: {
                    name: 'User Name',
                    email: 'user@example.com',
                    contact: '9999999999',
                },
                notes: {
                    address: 'Nut\'s Basket Corporate Office',
                },
                theme: {
                    color: '#F37254',
                },
                // Explicitly enabling UPI if needed, though usually enabled by default in Dashboard
                modal: {
                    ondismiss: function () {
                        setLoading(false);
                    }
                }
            };

            const rzp1 = new (window as any).Razorpay(options);
            rzp1.on('payment.failed', function (response: any) {
                alert(response.error.description);
                if (onError) onError(response.error);
            });
            rzp1.open();
        } catch (error) {
            console.error('Payment Error:', error);
            alert('Something went wrong while initiating payment');
            if (onError) onError(error);
        } finally {
            // setLoading(false); // Moved to modal ondismiss to keep loading state while modal is open
        }
    };

    return (
        <div className="flex flex-col items-center gap-4">
            <button
                onClick={handlePayment}
                disabled={loading}
                className="bg-gradient-to-r from-amber-500 to-orange-500 text-white px-8 py-4 rounded-2xl font-bold shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
            >
                {loading ? (
                    <>
                        <span className="animate-spin">⏳</span> Processing...
                    </>
                ) : (
                    'Join Nut\'s Basket Premium'
                )}
            </button>

            <div className="text-center">
                <p className="text-sm text-gray-500 mb-2">Secure Payment via</p>
                <div className="flex items-center justify-center gap-3 text-xs text-gray-600 font-medium">
                    <span className="flex items-center gap-1 bg-gray-100 px-2 py-1 rounded">
                        <span className="w-2 h-2 bg-blue-500 rounded-full"></span> Google Pay
                    </span>
                    <span className="flex items-center gap-1 bg-gray-100 px-2 py-1 rounded">
                        <span className="w-2 h-2 bg-purple-500 rounded-full"></span> PhonePe
                    </span>
                    <span className="flex items-center gap-1 bg-gray-100 px-2 py-1 rounded">
                        <span className="w-2 h-2 bg-blue-400 rounded-full"></span> Paytm
                    </span>
                    <span className="flex items-center gap-1 bg-gray-100 px-2 py-1 rounded">
                        <span className="w-2 h-2 bg-green-500 rounded-full"></span> UPI
                    </span>
                </div>
            </div>
        </div>
    );
};

export default PaymentButton;
