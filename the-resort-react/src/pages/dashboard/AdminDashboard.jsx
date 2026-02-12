
import React, { useContext, useEffect, useState } from 'react';
import { AuthContext } from '../../context/AuthContext';
import api from '../../services/api';

const AdminDashboard = () => {
    const { logout } = useContext(AuthContext);
    const [message, setMessage] = useState('');

    useEffect(() => {
        const fetchDashboard = async () => {
            try {
                const response = await api.get('/admin/dashboard');
                setMessage(response.data);
            } catch (error) {
                console.error("Failed to fetch admin dashboard");
            }
        };
        fetchDashboard();
    }, []);

    return (
        <div className="container mt-5">
            <h2 className="text-danger">Admin Dashboard</h2>
            <div className="alert alert-info">{message}</div>

            <div className="row mt-4">
                <div className="col-md-4">
                    <div className="card text-white bg-primary mb-3">
                        <div className="card-header">Users</div>
                        <div className="card-body">
                            <h5 className="card-title">Manage Users</h5>
                            <p className="card-text">View and manage all registered users.</p>
                        </div>
                    </div>
                </div>
                {/* More admin widgets */}
            </div>

            <button className="btn btn-dark mt-3" onClick={logout}>Logout</button>
        </div>
    );
};

export default AdminDashboard;
