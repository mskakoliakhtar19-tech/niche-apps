// =================================
// NICHE APPS
// PAYMENT MANAGEMENT SYSTEM
// =================================

const PAYMENT_METHODS = [
    {
        id: "bkash",
        name: "bKash",
        displayName: "বিকাশ"
    },
    {
        id: "nagad",
        name: "Nagad",
        displayName: "নগদ"
    },
    {
        id: "rocket",
        name: "Rocket",
        displayName: "রকেট"
    },
    {
        id: "cod",
        name: "Cash on Delivery",
        displayName: "ক্যাশ অন ডেলিভারি"
    }
];

// Generate unique order ID
function generateOrderId() {
    return "NICHE-" +
        Date.now() +
        "-" +
        Math.floor(Math.random() * 1000);
}

// Validate payment information
function validatePayment(amount, method) {

    if (!Number.isFinite(amount) || amount <= 0) {
        return {
            success: false,
            message: "সঠিক পেমেন্টের পরিমাণ দিন।"
        };
    }

    const selectedMethod =
        PAYMENT_METHODS.find(item => item.id === method);

    if (!selectedMethod) {
        return {
            success: false,
            message: "সঠিক পেমেন্ট পদ্ধতি নির্বাচন করুন।"
        };
    }

    return {
        success: true,
        message: "পেমেন্ট তথ্য সঠিক।"
    };
}

// Create payment request
function createPayment(amount, method) {

    const validation =
        validatePayment(amount, method);

    if (!validation.success) {
        return validation;
    }

    const selectedMethod =
        PAYMENT_METHODS.find(item => item.id === method);

    const payment = {
        orderId: generateOrderId(),
        amount: amount,
        currency: "BDT",
        method: selectedMethod.id,
        methodName: selectedMethod.displayName,
        status: "pending",
        createdAt: new Date().toISOString()
    };

    return {
        success: true,
        message: "পেমেন্ট অনুরোধ তৈরি হয়েছে।",
        payment: payment
    };
}

// Get available payment methods
function getPaymentMethods() {
    return PAYMENT_METHODS;
}

// Check payment status
function checkPaymentStatus(payment) {

    if (!payment || !payment.orderId) {
        return {
            success: false,
            message: "পেমেন্ট তথ্য পাওয়া যায়নি।"
        };
    }

    return {
        success: true,
        orderId: payment.orderId,
        status: payment.status,
        message: "পেমেন্টের অবস্থা: " + payment.status
    };
}

// Export for Node.js
if (typeof module !== "undefined") {
    module.exports = {
        PAYMENT_METHODS,
        generateOrderId,
        validatePayment,
        createPayment,
        getPaymentMethods,
        checkPaymentStatus
    };
}
