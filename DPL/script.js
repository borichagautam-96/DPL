// ============================================
// CONFIGURATION
// ============================================

/**
 * EmailJS Configuration
 * 
 * To enable email confirmation:
 * 1. Sign up at https://www.emailjs.com/
 * 2. Create an email service (Gmail, Outlook, etc.)
 * 3. Create an email template with these variables:
 *    - {{player_name}}, {{age}}, {{gender}}, {{ps_no}}, {{dept_no}}
 *    - {{department}}, {{seating_location}}, {{bus_route}}, {{mobile}}, {{email}}
 *    - {{player_role}}, {{photo_name}}, {{tshirt_size}}, {{tshirt_name}}
 *    - {{tshirt_number}}, {{willing_to_be}}
 * 4. Replace the values below with your credentials
 */
const EMAILJS_CONFIG = {
    PUBLIC_KEY: 'YOUR_EMAILJS_PUBLIC_KEY',  // Replace with your EmailJS public key
    SERVICE_ID: 'YOUR_SERVICE_ID',          // Replace with your service ID
    TEMPLATE_ID: 'YOUR_TEMPLATE_ID'         // Replace with your template ID
};

/**
 * Google Sheets Configuration
 * 
 * To enable Google Sheets integration:
 * 1. Create a new Google Sheet
 * 2. Go to Extensions > Apps Script
 * 3. Paste the following code:
 * 
 * function doPost(e) {
 *   var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
 *   var data = JSON.parse(e.postData.contents);
 *   
 *   sheet.appendRow([
 *     new Date(),
 *     data.playerName, data.age, data.gender, data.psNo, data.deptNo,
 *     data.department, data.seatingLocation, data.busRoute, data.mobile,
 *     data.email, data.playerRole, data.photoName, data.tshirtSize,
 *     data.tshirtName, data.tshirtNumber, data.willingToBe
 *   ]);
 *   
 *   return ContentService.createTextOutput(JSON.stringify({result: 'success'}))
 *     .setMimeType(ContentService.MimeType.JSON);
 * }
 * 
 * 4. Deploy as Web App (Execute as: Me, Access: Anyone)
 * 5. Copy the web app URL and paste it below
 */
const GOOGLE_SHEETS_URL = 'YOUR_GOOGLE_APPS_SCRIPT_WEB_APP_URL';  // Replace with your Apps Script URL

// ============================================
// INITIALIZE EMAILJS
// ============================================
(function () {
    if (EMAILJS_CONFIG.PUBLIC_KEY !== 'YOUR_EMAILJS_PUBLIC_KEY') {
        emailjs.init(EMAILJS_CONFIG.PUBLIC_KEY);
    }
})();

// ============================================
// SLIDESHOW FUNCTIONALITY
// ============================================
let currentSlide = 0;
const slides = document.querySelectorAll('.slide');
const indicators = document.querySelectorAll('.indicator');
const slideInterval = 4000; // 4 seconds

function showSlide(index) {
    // Remove active class from all slides and indicators
    slides.forEach(slide => slide.classList.remove('active'));
    indicators.forEach(indicator => indicator.classList.remove('active'));

    // Add active class to current slide and indicator
    slides[index].classList.add('active');
    indicators[index].classList.add('active');
}

function nextSlide() {
    currentSlide = (currentSlide + 1) % slides.length;
    showSlide(currentSlide);
}

// Auto-advance slideshow
let slideshowTimer = setInterval(nextSlide, slideInterval);

// Manual slide navigation via indicators
indicators.forEach((indicator, index) => {
    indicator.addEventListener('click', () => {
        currentSlide = index;
        showSlide(currentSlide);

        // Reset timer when manually changing slides
        clearInterval(slideshowTimer);
        slideshowTimer = setInterval(nextSlide, slideInterval);
    });
});

// ============================================
// DYNAMIC PLAYER FIELDS - REMOVED
// ============================================
// Player field is now a single static field

// ============================================
// FORM VALIDATION
// ============================================
const form = document.getElementById('registrationForm');

// Mobile number validation
const mobileInput = document.getElementById('mobile');
mobileInput.addEventListener('input', (e) => {
    e.target.value = e.target.value.replace(/[^0-9]/g, '').slice(0, 10);
});

// Email validation
const emailInput = document.getElementById('email');
emailInput.addEventListener('blur', (e) => {
    const email = e.target.value;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (email && !emailRegex.test(email)) {
        e.target.style.borderColor = 'var(--error-color)';
    } else {
        e.target.style.borderColor = 'rgba(255, 255, 255, 0.2)';
    }
});

// ============================================
// FORM SUBMISSION
// ============================================
form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const submitBtn = document.getElementById('submitBtn');
    const originalBtnText = submitBtn.innerHTML;

    // Disable submit button and show loading state
    submitBtn.disabled = true;
    submitBtn.innerHTML = '<span class="btn-text">Submitting...</span> <span class="btn-icon">⏳</span>';

    try {
        // Collect form data
        const photoFile = document.getElementById('photo').files[0];
        const formData = {
            playerName: document.getElementById('playerName').value,
            age: document.getElementById('age').value,
            gender: document.getElementById('gender').value,
            psNo: document.getElementById('psNo').value,
            deptNo: document.getElementById('deptNo').value,
            department: document.getElementById('department').value,
            seatingLocation: document.getElementById('seatingLocation').value,
            busRoute: document.getElementById('busRoute').value,
            mobile: document.getElementById('mobile').value,
            email: document.getElementById('email').value,
            playerRole: document.getElementById('playerRole').value,
            photoName: photoFile ? photoFile.name : 'No photo uploaded',
            tshirtSize: document.getElementById('tshirtSize').value,
            tshirtName: document.getElementById('tshirtName').value,
            tshirtNumber: document.getElementById('tshirtNumber').value,
            willingToBe: document.getElementById('willingToBe').value
        };

        // Submit to Google Sheets
        await submitToGoogleSheets(formData);

        // Send confirmation email
        await sendConfirmationEmail(formData);

        // Show success modal
        showSuccessModal();

        // Reset form
        form.reset();

    } catch (error) {
        console.error('Submission error:', error);
        alert('An error occurred during submission. Please try again.');
    } finally {
        // Re-enable submit button
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalBtnText;
    }
});

// ============================================
// GOOGLE SHEETS INTEGRATION
// ============================================
async function submitToGoogleSheets(formData) {
    if (GOOGLE_SHEETS_URL === 'YOUR_GOOGLE_APPS_SCRIPT_WEB_APP_URL') {
        console.warn('Google Sheets URL not configured. Skipping Google Sheets submission.');
        return;
    }

    try {
        const response = await fetch(GOOGLE_SHEETS_URL, {
            method: 'POST',
            mode: 'no-cors',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(formData)
        });

        console.log('Data submitted to Google Sheets successfully');
    } catch (error) {
        console.error('Google Sheets submission error:', error);
        throw new Error('Failed to submit to Google Sheets');
    }
}

// ============================================
// EMAIL CONFIRMATION
// ============================================
async function sendConfirmationEmail(formData) {
    if (EMAILJS_CONFIG.PUBLIC_KEY === 'YOUR_EMAILJS_PUBLIC_KEY') {
        console.warn('EmailJS not configured. Skipping email confirmation.');
        return;
    }

    try {
        const templateParams = {
            player_name: formData.playerName,
            age: formData.age,
            gender: formData.gender,
            ps_no: formData.psNo,
            dept_no: formData.deptNo,
            department: formData.department,
            seating_location: formData.seatingLocation,
            bus_route: formData.busRoute,
            mobile: formData.mobile,
            email: formData.email,
            player_role: formData.playerRole,
            photo_name: formData.photoName,
            tshirt_size: formData.tshirtSize,
            tshirt_name: formData.tshirtName,
            tshirt_number: formData.tshirtNumber,
            willing_to_be: formData.willingToBe
        };

        await emailjs.send(
            EMAILJS_CONFIG.SERVICE_ID,
            EMAILJS_CONFIG.TEMPLATE_ID,
            templateParams
        );

        console.log('Confirmation email sent successfully');
    } catch (error) {
        console.error('Email sending error:', error);
        // Don't throw error - allow submission to continue even if email fails
        console.warn('Email confirmation failed, but registration was successful');
    }
}

// ============================================
// SUCCESS MODAL
// ============================================
const successModal = document.getElementById('successModal');
const closeModalBtn = document.getElementById('closeModal');

function showSuccessModal() {
    successModal.classList.add('show');
    document.body.style.overflow = 'hidden';
}

function hideSuccessModal() {
    successModal.classList.remove('show');
    document.body.style.overflow = 'auto';
}

closeModalBtn.addEventListener('click', hideSuccessModal);

// Close modal when clicking outside
successModal.addEventListener('click', (e) => {
    if (e.target === successModal) {
        hideSuccessModal();
    }
});

// Close modal with Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && successModal.classList.contains('show')) {
        hideSuccessModal();
    }
});

// ============================================
// SMOOTH SCROLLING
// ============================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ============================================
// FADE OUT ANIMATION FOR REMOVING PLAYERS
// ============================================
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeOut {
        from {
            opacity: 1;
            transform: translateX(0);
        }
        to {
            opacity: 0;
            transform: translateX(-30px);
        }
    }
`;
document.head.appendChild(style);

// ============================================
// CONSOLE MESSAGES
// ============================================
console.log('%c🏏 Cricket Tournament Registration', 'font-size: 20px; font-weight: bold; color: #00d4ff;');
console.log('%cWebsite loaded successfully!', 'font-size: 14px; color: #00ff88;');

if (EMAILJS_CONFIG.PUBLIC_KEY === 'YOUR_EMAILJS_PUBLIC_KEY') {
    console.warn('%c⚠️ EmailJS not configured. Please update EMAILJS_CONFIG in script.js', 'font-size: 12px; color: #ffd700;');
}

if (GOOGLE_SHEETS_URL === 'YOUR_GOOGLE_APPS_SCRIPT_WEB_APP_URL') {
    console.warn('%c⚠️ Google Sheets not configured. Please update GOOGLE_SHEETS_URL in script.js', 'font-size: 12px; color: #ffd700;');
}
