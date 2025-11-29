import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './AdminPage.css';

function AdminPage() {
    const [registrations, setRegistrations] = useState([]);

    useEffect(() => {
        loadRegistrations();
    }, []);

    const loadRegistrations = () => {
        const data = localStorage.getItem('dplRegistrations');
        if (data) {
            setRegistrations(JSON.parse(data));
        }
    };

    const exportToCSV = () => {
        if (registrations.length === 0) {
            alert('No registrations to export!');
            return;
        }

        const headers = [
            'Timestamp', 'Player Name', 'Age', 'Gender', 'PS Number', 'Dept Number',
            'Department', 'Seating Location', 'Bus Route', 'Mobile', 'Email',
            'Seasons Played', 'Player Role', 'Photo Name', 'Photo URL',
            'T-shirt Size', 'T-shirt Name', 'T-shirt Number', 'Willing To Be'
        ];

        const csvContent = [
            headers.join(','),
            ...registrations.map(reg => [
                new Date(reg.timestamp).toLocaleString(),
                reg.playerName,
                reg.age,
                reg.gender,
                reg.psNo,
                reg.deptNo,
                reg.department,
                reg.seatingLocation,
                reg.busRoute,
                reg.mobile,
                reg.email,
                Array.isArray(reg.seasonsPlayed) ? reg.seasonsPlayed.join('; ') : '',
                reg.playerRole,
                reg.photoName,
                reg.photoUrl,
                reg.tshirtSize,
                reg.tshirtName,
                reg.tshirtNumber,
                Array.isArray(reg.willingToBe) ? reg.willingToBe.join('; ') : ''
            ].join(','))
        ].join('\n');

        const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
        const link = document.createElement('a');
        const url = URL.createObjectURL(blob);
        link.setAttribute('href', url);
        link.setAttribute('download', `DPL_Registrations_${new Date().toISOString().split('T')[0]}.csv`);
        link.style.visibility = 'hidden';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    const clearAllData = () => {
        if (window.confirm('Are you sure you want to delete ALL registrations? This cannot be undone!')) {
            localStorage.removeItem('dplRegistrations');
            setRegistrations([]);
            alert('All registrations have been deleted.');
        }
    };

    return (
        <div className="admin-page">
            <div className="admin-header">
                <h1>📊 DPL Admin Dashboard</h1>
                <Link to="/" className="back-link">← Back to Registration</Link>
            </div>

            <div className="admin-stats">
                <div className="stat-card">
                    <h3>Total Registrations</h3>
                    <p className="stat-number">{registrations.length}</p>
                </div>
            </div>

            <div className="admin-actions-bar">
                <button onClick={exportToCSV} className="btn-export">
                    📥 Export to CSV
                </button>
                <button onClick={loadRegistrations} className="btn-refresh">
                    🔄 Refresh Data
                </button>
                <button onClick={clearAllData} className="btn-delete">
                    🗑️ Clear All Data
                </button>
            </div>

            <div className="registrations-section">
                <h2>All Registrations</h2>
                {registrations.length === 0 ? (
                    <p className="no-data">No registrations yet.</p>
                ) : (
                    <div className="registration-grid">
                        {registrations.slice().reverse().map((reg) => (
                            <div key={reg.id} className="reg-card">
                                <div className="reg-card-header">
                                    <strong>{reg.playerName}</strong>
                                    <span className="reg-timestamp">
                                        {new Date(reg.timestamp).toLocaleString()}
                                    </span>
                                </div>
                                <div className="reg-card-body">
                                    <div className="reg-info">
                                        <p><strong>Age:</strong> {reg.age}</p>
                                        <p><strong>Gender:</strong> {reg.gender}</p>
                                        <p><strong>Email:</strong> {reg.email}</p>
                                        <p><strong>Mobile:</strong> {reg.mobile}</p>
                                        <p><strong>Department:</strong> {reg.department}</p>
                                        <p><strong>Role:</strong> {reg.playerRole}</p>
                                        <p><strong>T-shirt:</strong> {reg.tshirtSize} - {reg.tshirtName} #{reg.tshirtNumber}</p>
                                        {reg.seasonsPlayed && reg.seasonsPlayed.length > 0 && (
                                            <p><strong>Seasons:</strong> {reg.seasonsPlayed.join(', ')}</p>
                                        )}
                                        {reg.willingToBe && reg.willingToBe.length > 0 && (
                                            <p><strong>Willing to be:</strong> {reg.willingToBe.join(', ')}</p>
                                        )}
                                    </div>
                                    {reg.photoUrl && reg.photoUrl !== 'No photo uploaded' && (
                                        <div className="reg-photo">
                                            <img
                                                src={reg.photoUrl}
                                                alt={`${reg.playerName}'s photo`}
                                            />
                                        </div>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}

export default AdminPage;
