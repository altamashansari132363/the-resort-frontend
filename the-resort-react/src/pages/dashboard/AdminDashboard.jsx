import React, { useContext, useEffect, useState } from 'react';
import { AuthContext } from '../../context/AuthContext';
import api from '../../services/api';

const AdminDashboard = () => {
    const { logout } = useContext(AuthContext);
    const [stats, setStats] = useState({
        totalBookings: 0,
        totalRevenue: 0,
        bookings: []
    });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const response = await api.get('/bookings/admin/stats');
                setStats(response.data);
            } catch (error) {
                console.error("Failed to fetch admin stats");
            } finally {
                setLoading(false);
            }
        };
        fetchStats();
    }, []);

    return (
        <div className="container pt-5" style={{ marginTop: '100px' }} >
            <div className="d-flex justify-content-between align-items-center mb-4">
                <h2 className="text-danger fw-bold">Admin Dashboard</h2>
                <button className="btn btn-dark" onClick={logout}>Logout</button>
            </div>

            {loading ? (
                <div className="text-center py-5">
                    <div className="spinner-border text-danger" role="status">
                        <span className="visually-hidden">Loading...</span>
                    </div>
                </div>
            ) : (
                <>
                    <div className="row mb-4">
                        <div className="col-md-6 mb-3">
                            <div className="card text-white bg-primary shadow border-0 h-100">
                                <div className="card-body text-center p-4">
                                    <h5 className="card-title opacity-75">Total Bookings</h5>
                                    <h2 className="display-4 fw-bold">{stats.totalBookings}</h2>
                                </div>
                            </div>
                        </div>
                        <div className="col-md-6 mb-3">
                            <div className="card text-white bg-success shadow border-0 h-100">
                                <div className="card-body text-center p-4">
                                    <h5 className="card-title opacity-75">Total Revenue</h5>
                                    <h2 className="display-4 fw-bold">₹{stats.totalRevenue.toLocaleString()}</h2>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="card shadow border-0">
                        <div className="card-header bg-white py-3">
                            <h5 className="mb-0 fw-bold">Recent Bookings</h5>
                        </div>
                        <div className="card-body p-0">
                            <div className="table-responsive">
                                <table className="table table-hover align-middle mb-0">
                                    <thead className="bg-light">
                                        <tr>
                                            <th className="px-4 py-3">Booking ID</th>
                                            <th className="py-3">User Details</th>
                                            <th className="py-3">Package</th>
                                            <th className="py-3">Date</th>
                                            <th className="py-3">Amount</th>
                                            <th className="py-3 text-center">Status</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {stats.bookings.length === 0 ? (
                                            <tr>
                                                <td colSpan="6" className="text-center py-5 text-muted">No bookings found</td>
                                            </tr>
                                        ) : (
                                            stats.bookings.map((booking) => (
                                                <tr key={booking.id}>
                                                    <td className="px-4">#{booking.id}</td>
                                                    <td>
                                                        <div className="fw-bold">{booking.user.name}</div>
                                                        <small className="text-muted">{booking.user.email}</small>
                                                    </td>
                                                    <td>
                                                        <div className="small fw-bold">{booking.resortPackage.name}</div>
                                                        <small className="text-muted">{booking.resortPackage.duration}</small>
                                                    </td>
                                                    <td>{new Date(booking.bookingDate).toLocaleDateString()}</td>
                                                    <td>₹{booking.amount}</td>
                                                    <td className="text-center">
                                                        <span className={`badge rounded-pill bg-success px-3`}>
                                                            {booking.paymentStatus}
                                                        </span>
                                                    </td>
                                                </tr>
                                            ))
                                        )}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                </>
            )}
        </div>
    );
};

export default AdminDashboard;
