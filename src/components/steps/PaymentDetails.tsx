import React, { useState } from "react";

interface PaymentDetailsProps {
    registrationId: string;
    applicantName: string;
    mobileNumber: string;
    gender: string;
    totalAmount: number;
    onBack: () => void;
    onNext: () => void;
}

const PaymentDetails: React.FC<PaymentDetailsProps> = ({
    registrationId,
    applicantName,
    mobileNumber,
    gender,
    totalAmount,
    onBack,
    onNext,
}) => {
    const [paymentType, setPaymentType] = useState("");
    const [agreed, setAgreed] = useState(false);
    const [paymentSuccess, setPaymentSuccess] = useState(false);
    const [transactionNumber] = useState(() => "UG" + Date.now());
    const [paymentRef] = useState(
        () => "PTM" + Date.now().toString().slice(-8).toUpperCase()
    );

    const handlePayment = () => {
        if (agreed && paymentType) {
            setTimeout(() => {
                setPaymentSuccess(true);
            }, 1000);
        } else {
            alert("Please select a payment type and agree to the terms.");
        }
    };

    if (paymentSuccess) {
        return (
            <div className="bg-white p-6 rounded-xl shadow-md border border-gray-200">
                <h2 className="text-lg font-semibold text-teal-700 mb-4 text-center">
                    Payment Receipt
                </h2>
                <table className="w-full text-sm text-gray-700 border border-gray-300 rounded-lg">
                    <tbody>
                        <tr className="border-b">
                            <td className="py-2 px-3 font-medium">Applicant Name:</td>
                            <td className="py-2 px-3">{applicantName}</td>
                            <td className="py-2 px-3 font-medium">Registration Number:</td>
                            <td className="py-2 px-3">{registrationId}</td>
                        </tr>
                        <tr className="border-b">
                            <td className="py-2 px-3 font-medium">Mobile Number:</td>
                            <td className="py-2 px-3">{mobileNumber}</td>
                            <td className="py-2 px-3 font-medium">Gender:</td>
                            <td className="py-2 px-3">{gender}</td>
                        </tr>
                        <tr className="border-b">
                            <td className="py-2 px-3 font-medium">Transaction Date:</td>
                            <td className="py-2 px-3">{new Date().toLocaleString()}</td>
                            <td className="py-2 px-3 font-medium">Transaction Amount:</td>
                            <td className="py-2 px-3">₹{(totalAmount * 1.02).toFixed(2)}</td>
                        </tr>
                        <tr className="border-b">
                            <td className="py-2 px-3 font-medium">Transaction Number:</td>
                            <td className="py-2 px-3">{transactionNumber}</td>
                            <td className="py-2 px-3 font-medium">Payment Ref. No.:</td>
                            <td className="py-2 px-3">{paymentRef}</td>
                        </tr>
                        <tr>
                            <td className="py-2 px-3 font-medium">Payment Status:</td>
                            <td colSpan={3} className="py-2 px-3">
                                <span className="text-green-600 font-semibold">Success</span>
                            </td>
                        </tr>
                    </tbody>
                </table>

                <div className="mt-6 flex justify-center">
                    <button
                        onClick={onNext}
                        className="bg-teal-600 hover:bg-teal-700 text-white px-6 py-2 rounded-lg shadow"
                    >
                        Continue
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="bg-white p-6 rounded-2xl shadow-md border border-gray-200">
            <h2 className="text-center text-lg font-semibold text-teal-700 mb-4">
                Payment Details
            </h2>

            <div className="grid grid-cols-2 gap-6">
                {/* Left: Payment Type */}
                <div >
                    <h3 className="font-semibold text-gray-700 mb-2">Select Payment Type</h3>
                     <div className="space-y-2">
              {[
                "Net Banking (IOB)",
                "Net Banking (SBI)",
                "Net Banking (Other Banks)",
                "UPI",
                "Debit Card",
                "Credit Card",
              ].map((option) => (
                <label
                  key={option}
                  className="flex items-center space-x-2 cursor-pointer"
                >
                  <input
                    type="radio"
                    name="paymentType"
                    value={option}
                    checked={paymentType === option}
                    onChange={(e) => setPaymentType(e.target.value)}
                    className="text-teal-600"
                  />
                  <span>{option}</span>
                </label>
              ))}
            </div>
                </div>

                {/* Right: Payment Summary */}
                <div className="border rounded-lg p-4 bg-gray-50">
                    <h3 className="font-semibold text-gray-700 mb-2 text-center">
                        Payment Summary
                    </h3>
                    <table className="w-full text-sm">
                        <tbody>
                            <tr>
                                <td className="py-1 font-medium">Name</td>
                                <td className="py-1 text-right">{applicantName}</td>
                            </tr>
                            <tr>
                                <td className="py-1 font-medium">Registration No.</td>
                                <td className="py-1 text-right">{registrationId}</td>
                            </tr>
                            <tr>
                                <td className="py-1 font-medium">Fee Amount</td>
                                <td className="py-1 text-right">
                                    ₹{totalAmount.toFixed(2)} (Incl. GST)
                                </td>
                            </tr>
                            <tr>
                                <td className="py-1 font-medium">Late Fee Amount</td>
                                <td className="py-1 text-right">₹0.00</td>
                            </tr>
                            <tr>
                                <td className="py-1 font-medium">Convenience Charges</td>
                                <td className="py-1 text-right">₹0.00</td>
                            </tr>
                            <tr className="border-t font-semibold text-gray-700">
                                <td className="py-1">Total Payment</td>
                                <td className="py-1 text-right">
                                    ₹{totalAmount.toFixed(2)}
                                </td>
                            </tr>
                        </tbody>
                    </table>

                    <div className="flex gap-2 mt-4 justify-center">
                        <button
                            onClick={handlePayment}
                            className="bg-yellow-500 hover:bg-yellow-600 text-white px-4 py-2 rounded-md"
                        >
                            Pay Now
                        </button>
                        <button
                            onClick={onBack}
                            className="bg-gray-400 hover:bg-gray-500 text-white px-4 py-2 rounded-md"
                        >
                            Cancel
                        </button>
                    </div>
                </div>
            </div>

            <div className="mt-4">
                <label className="text-sm text-gray-700">
                    <input
                        type="checkbox"
                        checked={agreed}
                        onChange={() => setAgreed(!agreed)}
                        className="mr-2"
                    />
                    I agree to the terms & conditions and request for registration
                </label>

                <p className="text-xs text-red-600 mt-2">
                    <strong>Note:</strong> While making payments, if the amount is deducted but
                    the transaction fails, click on “Verify and Continue.” If successful,
                    the status will update automatically. Refunds (if any) will be
                    processed within 7 working days.
                </p>
            </div>
        </div>
    );
};

export default PaymentDetails;
