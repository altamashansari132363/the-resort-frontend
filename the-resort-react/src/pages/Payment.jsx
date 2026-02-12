import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import api from '../services/api';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const Payment = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const { selectedPackage } = location.state || {};
    const [paymentMethod, setPaymentMethod] = useState('card');
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (!selectedPackage) {
            navigate('/user/dashboard');
        }
    }, [selectedPackage, navigate]);

    if (!selectedPackage) return null;

    const handlePayment = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            const response = await api.post('/bookings/book', {
                packageId: selectedPackage.id,
                amount: selectedPackage.price
            });

            if (response.status === 200) {
                toast.success("Payment Successful!");
                toast.success("Package Booked Successfully!");
                setTimeout(() => {
                    navigate('/my-bookings');
                }, 2000);
            }
        } catch (error) {
            console.error("Booking failed", error);
            toast.error("Payment failed. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="container pt-5" style={{ marginTop: '100px' }} >
            <ToastContainer />
            <div className="row justify-content-center">
                <div className="col-md-8">
                    <div className="card shadow-lg border-0">
                        <div className="card-header bg-primary text-white text-center py-3">
                            <h3>Secure Payment</h3>
                        </div>
                        <div className="card-body p-4">
                            <div className="row mb-4">
                                <div className="col-md-6">
                                    <h5>Package Details</h5>
                                    <p><strong>Name:</strong> {selectedPackage.name}</p>
                                    <p><strong>Duration:</strong> {selectedPackage.duration}</p>
                                </div>
                                <div className="col-md-6 text-md-end">
                                    <h5>Total Amount</h5>
                                    <h2 className="text-primary">₹{selectedPackage.price}</h2>
                                </div>
                            </div>

                            <hr />

                            <form onSubmit={handlePayment}>
                                <h5 className="mb-3">Select Payment Method</h5>
                                <div className="payment-options mb-4">
                                    <div className="form-check mb-2">
                                        <input
                                            className="form-check-input"
                                            type="radio"
                                            name="paymentMethod"
                                            id="card"
                                            value="card"
                                            checked={paymentMethod === 'card'}
                                            onChange={(e) => setPaymentMethod(e.target.value)}
                                        />
                                        <label className="form-check-label" htmlFor="card">
                                            Credit / Debit Card
                                        </label>
                                    </div>
                                    <div className="form-check mb-2">
                                        <input
                                            className="form-check-input"
                                            type="radio"
                                            name="paymentMethod"
                                            id="upi"
                                            value="upi"
                                            checked={paymentMethod === 'upi'}
                                            onChange={(e) => setPaymentMethod(e.target.value)}
                                        />
                                        <label className="form-check-label" htmlFor="upi">
                                            UPI (Google Pay, PhonePe, etc.)
                                        </label>
                                    </div>
                                    <div className="form-check mb-2">
                                        <input
                                            className="form-check-input"
                                            type="radio"
                                            name="paymentMethod"
                                            id="netbanking"
                                            value="netbanking"
                                            checked={paymentMethod === 'netbanking'}
                                            onChange={(e) => setPaymentMethod(e.target.value)}
                                        />
                                        <label className="form-check-label" htmlFor="netbanking">
                                            Net Banking
                                        </label>
                                    </div>
                                </div>

                                {paymentMethod === 'card' && (
                                    <div className="card-details mb-4">
                                        <div className="mb-3">
                                            <input type="text" className="form-control" placeholder="Card Holder Name" required />
                                        </div>
                                        <div className="mb-3">
                                            <input type="text" className="form-control" placeholder="Card Number" required />
                                        </div>
                                        <div className="row">
                                            <div className="col-md-6 mb-3">
                                                <input type="text" className="form-control" placeholder="Expiry (MM/YY)" required />
                                            </div>
                                            <div className="col-md-6 mb-3">
                                                <input type="text" className="form-control" placeholder="CVV" required />
                                            </div>
                                        </div>
                                    </div>
                                )}

                                <button
                                    type="submit"
                                    className="btn btn-primary w-100 py-3 mt-2"
                                    disabled={loading}
                                >
                                    {loading ? 'Processing...' : `Pay ₹${selectedPackage.price}`}
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Payment;
