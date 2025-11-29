import { Link } from 'react-router-dom';
import './Footer.css';

function Footer() {
    return (
        <footer className="footer">
            <p>&copy; 2026 DPL Season 4. All rights reserved.</p>
            <Link to="/admin" className="admin-link">⚙️ Admin Dashboard</Link>
        </footer>
    );
}

export default Footer;
