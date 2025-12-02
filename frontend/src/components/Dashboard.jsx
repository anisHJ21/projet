import React, { useState, useEffect } from 'react';
import MapComponent from './MapComponent';
import { AlertTriangle, CheckCircle, Trash2 } from 'lucide-react';
import api from '../services/api';

function Dashboard() {
    const [points, setPoints] = useState([]);
    const [stats, setStats] = useState({ total: 0, full: 0 });
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        fetchPoints();
    }, []);

    const fetchPoints = async () => {
        try {
            const response = await api.getPoints();
            const data = response.data;
            setPoints(data);
            setStats({
                total: data.length,
                full: data.filter(p => p.fillLevel > 90).length
            });
            setLoading(false);
        } catch (err) {
            console.error("Failed to fetch points:", err);
            setError("Failed to connect to backend. Is it running?");
            setLoading(false);
            // Fallback to mock data for demonstration if backend is down
            const mockPoints = [
                { id: '1', latitude: 48.8566, longitude: 2.3522, type: 'PLASTIC', fillLevel: 80, status: 'OK' },
                { id: '2', latitude: 48.8606, longitude: 2.3376, type: 'GLASS', fillLevel: 20, status: 'OK' },
                { id: '3', latitude: 48.8529, longitude: 2.3499, type: 'ORGANIC', fillLevel: 95, status: 'FULL' },
                { id: '4', latitude: 48.8700, longitude: 2.3400, type: 'PLASTIC', fillLevel: 45, status: 'OK' },
            ];
            setPoints(mockPoints);
            setStats({
                total: mockPoints.length,
                full: mockPoints.filter(p => p.fillLevel > 90).length
            });
        }
    };

    return (
        <div className="space-y-6">
            {error && (
                <div className="bg-yellow-100 border-l-4 border-yellow-500 text-yellow-700 p-4" role="alert">
                    <p className="font-bold">Warning</p>
                    <p>{error} (Showing mock data)</p>
                </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-white p-4 rounded-lg shadow border-l-4 border-blue-500">
                    <div className="flex justify-between items-center">
                        <div>
                            <h3 className="text-gray-500 text-sm uppercase">Total Points</h3>
                            <p className="text-2xl font-bold">{stats.total}</p>
                        </div>
                        <Trash2 className="text-blue-500 opacity-50" size={32} />
                    </div>
                </div>
                <div className="bg-white p-4 rounded-lg shadow border-l-4 border-red-500">
                    <div className="flex justify-between items-center">
                        <div>
                            <h3 className="text-gray-500 text-sm uppercase">Critical (&gt;90%)</h3>
                            <p className="text-2xl font-bold text-red-600">{stats.full}</p>
                        </div>
                        <AlertTriangle className="text-red-500 opacity-50" size={32} />
                    </div>
                </div>
                <div className="bg-white p-4 rounded-lg shadow border-l-4 border-green-500">
                    <div className="flex justify-between items-center">
                        <div>
                            <h3 className="text-gray-500 text-sm uppercase">System Status</h3>
                            <p className="text-2xl font-bold text-green-600">Operational</p>
                        </div>
                        <CheckCircle className="text-green-500 opacity-50" size={32} />
                    </div>
                </div>
            </div>

            <div className="bg-white p-4 rounded-lg shadow">
                <h2 className="text-xl font-bold mb-4 text-gray-800">Live Map Overview</h2>
                <MapComponent points={points} />
            </div>
        </div>
    );
}

export default Dashboard;
