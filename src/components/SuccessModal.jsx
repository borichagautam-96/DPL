import { useEffect } from 'react';
import './SuccessModal.css';

function SuccessModal({ isOpen, onClose }) {
    useEffect(() => {
        const handleEscape = (e) => {
            if (e.key === 'Escape' && isOpen) {
                onClose();
            }
        };

        const handleBodyOverflow = () => {
            if (isOpen) {
                document.body.style.overflow = 'hidden';
            } else {
                document.body.style.overflow = 'auto';
            }
        };

        document.addEventListener('keydown', handleEscape);
        handleBodyOverflow();

        return () => {
            document.removeEventListener('keydown', handleEscape);
            document.body.style.overflow = 'auto';
        };
    }, [isOpen, onClose]);

    if (!isOpen) return null;

    const handleBackdropClick = (e) => {
        if (e.target === e.currentTarget) {
            onClose();
        }
    };

    return (
        <div className="modal show" onClick={handleBackdropClick}>
            <div className="modal-content glass-panel">
                <div className="success-icon">✅</div>
                <h2>Registration Successful!</h2>
                <p>Welcome to DPL Season 4!</p>
                <p className="success-message">
                    A confirmation email has been sent to your email address with further details.
                </p>
                <button className="close-modal-btn" onClick={onClose}>
                    Close
                </button>
            </div>
        </div>
    );
}

export default SuccessModal;
