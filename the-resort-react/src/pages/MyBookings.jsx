import React, { useEffect, useState } from 'react';
import api from '../services/api';
import { Link } from 'react-router-dom';

const MyBookings = () => {
    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchBookings = async () => {
            try {
                const response = await api.get('/bookings/my-bookings');
                setBookings(response.data);
            } catch (error) {
                console.error("Failed to fetch bookings");
            } finally {
                setLoading(false);
            }
        };
        fetchBookings();
    }, []);

    return (
        <div className="container pt-5" style={{ marginTop: '100px' }} >
            <div className="d-flex justify-content-between align-items-center mb-4">
                <h2>My Bookings</h2>
                <Link to="/user/dashboard" className="btn btn-outline-primary">Back to Dashboard</Link>
            </div>

            {loading ? (
                <div className="text-center py-5">
                    <div className="spinner-border text-primary" role="status">
                        <span className="visually-hidden">Loading...</span>
                    </div>
                </div>
            ) : bookings.length === 0 ? (
                <div className="card border-0 shadow-sm p-5 text-center">
                    <h4>No bookings found</h4>
                    <p className="text-muted">You haven't booked any packages yet.</p>
                    <Link to="/user/dashboard" className="btn btn-primary mt-3">Browse Packages</Link>
                </div>
            ) : (
                <div className="table-responsive shadow-sm rounded">
                    <table className="table table-hover align-middle mb-0">
                        <thead className="bg-light">
                            <tr>
                                <th className="py-3">Booking ID</th>
                                <th className="py-3">Package Name</th>
                                <th className="py-3">Booking Date</th>
                                <th className="py-3">Amount</th>
                                <th className="py-3">Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {bookings.map((booking) => (
                                <tr key={booking.id}>
                                    <td>#{booking.id}</td>
                                    <td>
                                        <div className="fw-bold">{booking.resortPackage.name}</div>
                                        <small className="text-muted">{booking.resortPackage.duration}</small>
                                    </td>
                                    <td>{new Date(booking.bookingDate).toLocaleDateString()}</td>
                                    <td>₹{booking.amount}</td>
                                    <td>
                                        <span className={`badge rounded-pill ${booking.paymentStatus === 'SUCCESS' ? 'bg-success' : 'bg-warning'}`}>
                                            {booking.paymentStatus}
                                        </span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
};

export default MyBookings;
