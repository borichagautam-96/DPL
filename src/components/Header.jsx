import './Header.css';
import dplLogo from '../assets/dpl-logo.png';

function Header() {
    return (
        <header className="header">
            <div className="logo-section">
                <img src={dplLogo} alt="DPL Logo" className="logo-image" />
                <h1 className="main-title">DPL Season 4</h1>
            </div>
        </header>
    );
}

export default Header;
