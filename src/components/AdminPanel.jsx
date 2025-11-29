import { useState, useEffect } from 'react';
import './AdminPanel.css';

function AdminPanel() {
    const [registrations, setRegistrations] = useState([]);
    const [showPanel, setShowPanel] = useState(false);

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

        // CSV headers
        const headers = [
            'Timestamp', 'Player Name', 'Age', 'Gender', 'PS Number', 'Dept Number',
            'Department', 'Seating Location', 'Bus Route', 'Mobile', 'Email',
            'Seasons Played', 'Player Role', 'Photo Name', 'Photo URL',
            'T-shirt Size', 'T-shirt Name', 'T-shirt Number', 'Willing To Be'
        ];

        // Convert data to CSV format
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

        // Create and download file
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
        <div className="admin-panel">
            <button
                className="admin-toggle-btn"
                onClick={() => setShowPanel(!showPanel)}
            >
                {showPanel ? '✖ Close Admin' : '⚙️ Admin Panel'} ({registrations.length})
            </button>

            {showPanel && (
                <div className="admin-content glass-panel">
                    <h2>📊 Registration Management</h2>
                    <p className="admin-info">
                        Total Registrations: <strong>{registrations.length}</strong>
                    </p>

                    <div className="admin-actions">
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

                    <div className="registrations-list">
                        <h3>Recent Registrations:</h3>
                        {registrations.length === 0 ? (
                            <p className="no-data">No registrations yet.</p>
                        ) : (
                            <div className="registration-cards">
                                {registrations.slice().reverse().slice(0, 5).map((reg) => (
                                    <div key={reg.id} className="registration-card">
                                        <div className="card-header">
                                            <strong>{reg.playerName}</strong>
                                            <span className="timestamp">
                                                {new Date(reg.timestamp).toLocaleString()}
                                            </span>
                                        </div>
                                        <div className="card-body">
                                            <p>📧 {reg.email}</p>
                                            <p>📱 {reg.mobile}</p>
                                            <p>🏏 {reg.playerRole}</p>
                                            {reg.photoUrl && reg.photoUrl !== 'No photo uploaded' && (
                                                <div className="photo-preview">
                                                    <img
                                                        src={reg.photoUrl}
                                                        alt={`${reg.playerName}'s photo`}
                                                        className="player-photo"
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
            )}
        </div>
    );
}

export default AdminPanel;
