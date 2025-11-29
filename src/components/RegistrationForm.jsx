import { useState } from 'react';
import emailjs from '@emailjs/browser';
import { EMAILJS_CONFIG, GOOGLE_SHEETS_URL } from '../config/config';
import './RegistrationForm.css';

function RegistrationForm({ onSuccess }) {
    const [formData, setFormData] = useState({
        playerName: '',
        age: '',
        gender: '',
        psNo: '',
        deptNo: '',
        department: '',
        seatingLocation: '',
        busRoute: '',
        mobile: '',
        email: '',
        playerRole: '',
        photo: null,
        tshirtSize: '',
        tshirtName: '',
        tshirtNumber: '',
        willingToBe: [],
        seasonsPlayed: []
    });

    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleInputChange = (e) => {
        const { name, value, files } = e.target;

        if (name === 'photo') {
            setFormData(prev => ({ ...prev, [name]: files[0] }));
        } else if (name === 'mobile') {
            // Only allow numbers and limit to 10 digits
            const numericValue = value.replace(/[^0-9]/g, '').slice(0, 10);
            setFormData(prev => ({ ...prev, [name]: numericValue }));
        } else {
            setFormData(prev => ({ ...prev, [name]: value }));
        }
    };
    gender: '',
        psNo: '',
            deptNo: '',
                department: '',
                    seatingLocation: '',
                        busRoute: '',
                            mobile: '',
                                email: '',
                                    playerRole: '',
                                        photo: null,
                                            tshirtSize: '',
                                                tshirtName: '',
                                                    tshirtNumber: '',
                                                        willingToBe: [],
                                                            seasonsPlayed: []
});

// Reset file input
const fileInput = document.getElementById('photo');
if (fileInput) fileInput.value = '';

    } catch (error) {
    console.error('Submission error:', error);
    alert('An error occurred during submission. Please try again.');
} finally {
    setIsSubmitting(false);
}
};

return (
    <section className="form-container glass-panel">
        <div className="form-header">
            <h2>Team Registration</h2>
            <p>Complete the form below to secure your spot in DPL Season 4</p>
        </div>

        <form onSubmit={handleSubmit} className="registration-form">
            {/* Player Name */}
            <div className="form-group slide-in">
                <label htmlFor="playerName">
                    <span className="icon">👤</span>
                    Player Name
                </label>
                <input
                    type="text"
                    id="playerName"
                    name="playerName"
                    value={formData.playerName}
                    onChange={handleInputChange}
                    placeholder="Enter your full name"
                    required
                />
            </div>

            {/* Age */}
            <div className="form-group slide-in">
                <label htmlFor="age">
                    <span className="icon">🎂</span>
                    Age
                </label>
                <input
                    type="number"
                    id="age"
                    name="age"
                    value={formData.age}
                    onChange={handleInputChange}
                    placeholder="Enter your age"
                    min="15"
                    max="100"
                    required
                />
            </div>

            {/* Gender */}
            <div className="form-group slide-in">
                <label htmlFor="gender">
                    <span className="icon">⚧</span>
                    Gender
                </label>
                <select
                    id="gender"
                    name="gender"
                    value={formData.gender}
                    onChange={handleInputChange}
                    required
                >
                    <option value="">Select Gender</option>
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Other">Other</option>
                </select>
            </div>

            {/* PS Number */}
            <div className="form-group slide-in">
                <label htmlFor="psNo">
                    <span className="icon">🆔</span>
                    PS Number
                </label>
                <input
                    type="text"
                    id="psNo"
                    name="psNo"
                    value={formData.psNo}
                    onChange={handleInputChange}
                    placeholder="Enter your PS Number"
                    required
                />
            </div>

            {/* Department Number */}
            <div className="form-group slide-in">
                <label htmlFor="deptNo">
                    <span className="icon">🔢</span>
                    Department Number
                </label>
                <input
                    type="text"
                    id="deptNo"
                    name="deptNo"
                    value={formData.deptNo}
                    onChange={handleInputChange}
                    placeholder="Enter department number"
                    required
                />
            </div>

            {/* Department Name */}
            <div className="form-group slide-in">
                <label htmlFor="department">
                    <span className="icon">🏢</span>
                    Department Name
                </label>
                <input
                    type="text"
                    id="department"
                    name="department"
                    value={formData.department}
                    onChange={handleInputChange}
                    placeholder="Enter your department"
                    required
                />
            </div>

            {/* Seating Location */}
            <div className="form-group slide-in">
                <label htmlFor="seatingLocation">
                    <span className="icon">💺</span>
                    Seating Location
                </label>
                <input
                    type="text"
                    id="seatingLocation"
                    name="seatingLocation"
                    value={formData.seatingLocation}
                    onChange={handleInputChange}
                    placeholder="Enter seating location"
                    required
                />
            </div>

            {/* Bus Route */}
            <div className="form-group slide-in">
                <label htmlFor="busRoute">
                    <span className="icon">🚌</span>
                    Bus Route
                </label>
                <input
                    type="text"
                    id="busRoute"
                    name="busRoute"
                    value={formData.busRoute}
                    onChange={handleInputChange}
                    placeholder="Enter bus route"
                    required
                />
            </div>

            {/* Mobile Number */}
            <div className="form-group slide-in">
                <label htmlFor="mobile">
                    <span className="icon">📱</span>
                    Mobile Number
                </label>
                <input
                    type="tel"
                    id="mobile"
                    name="mobile"
                    value={formData.mobile}
                    onChange={handleInputChange}
                    placeholder="Enter 10-digit mobile number"
                    pattern="[0-9]{10}"
                    required
                />
                <small className="input-hint">Enter 10 digits only</small>
            </div>

            {/* Email */}
            <div className="form-group slide-in">
                <label htmlFor="email">
                    <span className="icon">📧</span>
                    Email Address
                </label>
                <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="your.email@example.com"
                    required
                />
                <small className="input-hint">Confirmation will be sent to this email</small>
            </div>

            {/* Played in DPL Seasons */}
            <div className="form-group slide-in">
                <label>
                    <span className="icon">🏆</span>
                    Played in DPL Seasons
                </label>
                <div className="checkbox-group">
                    <label className="checkbox-label">
                        <input
                            type="checkbox"
                            name="seasonsPlayed"
                            value="Season 1"
                            checked={formData.seasonsPlayed.includes('Season 1')}
                            onChange={handleCheckboxChange}
                        />
                        <span>Season 1</span>
                    </label>
                    <label className="checkbox-label">
                        <input
                            type="checkbox"
                            name="seasonsPlayed"
                            value="Season 2"
                            checked={formData.seasonsPlayed.includes('Season 2')}
                            onChange={handleCheckboxChange}
                        />
                        <span>Season 2</span>
                    </label>
                    <label className="checkbox-label">
                        <input
                            type="checkbox"
                            name="seasonsPlayed"
                            value="Season 3"
                            checked={formData.seasonsPlayed.includes('Season 3')}
                            onChange={handleCheckboxChange}
                        />
                        <span>Season 3</span>
                    </label>
                </div>
                <small className="input-hint">Select all seasons you participated in</small>
            </div>

            {/* Player Role */}
            <div className="form-group slide-in">
                <label htmlFor="playerRole">
                    <span className="icon">🏏</span>
                    Player Role
                </label>
                <select
                    id="playerRole"
                    name="playerRole"
                    value={formData.playerRole}
                    onChange={handleInputChange}
                    required
                >
                    <option value="">Select Player Role</option>
                    <option value="Batsman">Batsman</option>
                    <option value="Bowler">Bowler</option>
                    <option value="Batting All-Rounder">Batting All-Rounder</option>
                    <option value="Bowling All-Rounder">Bowling All-Rounder</option>
                    <option value="Fielder">Fielder</option>
                    <option value="Wicket Keeper">Wicket Keeper</option>
                </select>
            </div>

            {/* Photo Upload */}
            <div className="form-group slide-in">
                <label htmlFor="photo">
                    <span className="icon">📷</span>
                    Player Photo
                </label>
                <input
                    type="file"
                    id="photo"
                    name="photo"
                    onChange={handleInputChange}
                    accept="image/*"
                    required
                />
                <small className="input-hint">Upload a clear photo (JPG, PNG, max 5MB)</small>
            </div>

            {/* T-shirt Size */}
            <div className="form-group slide-in">
                <label htmlFor="tshirtSize">
                    <span className="icon">👕</span>
                    T-shirt Size
                </label>
                <select
                    id="tshirtSize"
                    name="tshirtSize"
                    value={formData.tshirtSize}
                    onChange={handleInputChange}
                    required
                >
                    <option value="">Select T-shirt Size</option>
                    <option value="XS">XS - Extra Small</option>
                    <option value="S">S - Small</option>
                    <option value="M">M - Medium</option>
                    <option value="L">L - Large</option>
                    <option value="XL">XL - Extra Large</option>
                    <option value="XXL">XXL - Double XL</option>
                    <option value="XXXL">XXXL - Triple XL</option>
                </select>
            </div>

            {/* T-shirt Name */}
            <div className="form-group slide-in">
                <label htmlFor="tshirtName">
                    <span className="icon">✏️</span>
                    T-shirt Name
                </label>
                <input
                    type="text"
                    id="tshirtName"
                    name="tshirtName"
                    value={formData.tshirtName}
                    onChange={handleInputChange}
                    placeholder="Name to print on T-shirt"
                    required
                />
                <small className="input-hint">This will be printed on your jersey</small>
            </div>

            {/* T-shirt Number */}
            <div className="form-group slide-in">
                <label htmlFor="tshirtNumber">
                    <span className="icon">🔢</span>
                    T-shirt Number
                </label>
                <input
                    type="number"
                    id="tshirtNumber"
                    name="tshirtNumber"
                    value={formData.tshirtNumber}
                    onChange={handleInputChange}
                    placeholder="Enter jersey number (1-99)"
                    min="1"
                    max="99"
                    required
                />
                <small className="input-hint">Choose your preferred jersey number</small>
            </div>

            {/* Willing to be */}
            <div className="form-group slide-in">
                <label>
                    <span className="icon">🎯</span>
                    Willing to be
                </label>
                <div className="checkbox-group">
                    <label className="checkbox-label">
                        <input
                            type="checkbox"
                            name="willingToBe"
                            value="Team Owner"
                            checked={formData.willingToBe.includes('Team Owner')}
                            onChange={handleCheckboxChange}
                        />
                        <span>Team Owner</span>
                    </label>
                    <label className="checkbox-label">
                        <input
                            type="checkbox"
                            name="willingToBe"
                            value="Commentator"
                            checked={formData.willingToBe.includes('Commentator')}
                            onChange={handleCheckboxChange}
                        />
                        <span>Commentator</span>
                    </label>
                    <label className="checkbox-label">
                        <input
                            type="checkbox"
                            name="willingToBe"
                            value="Volunteer"
                            checked={formData.willingToBe.includes('Volunteer')}
                            onChange={handleCheckboxChange}
                        />
                        <span>Volunteer</span>
                    </label>
                </div>
                <small className="input-hint">Team Owners will be finalized by the committee</small>
            </div>

            {/* Submit Button */}
            <div className="form-actions slide-in">
                <button type="submit" className="submit-btn" disabled={isSubmitting}>
                    <span className="btn-text">
                        {isSubmitting ? 'Submitting...' : 'Register Now'}
                    </span>
                    <span className="btn-icon">{isSubmitting ? '⏳' : '🏏'}</span>
                </button>
            </div>
        </form>
    </section>
);
    }

export default RegistrationForm;
