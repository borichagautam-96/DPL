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
export const EMAILJS_CONFIG = {
    PUBLIC_KEY: 'YOUR_EMAILJS_PUBLIC_KEY',  // Replace with your EmailJS public key
    SERVICE_ID: 'YOUR_SERVICE_ID',          // Replace with your service ID
    TEMPLATE_ID: 'YOUR_TEMPLATE_ID'         // Replace with your template ID
};

/**
 * Google Sheets Configuration
 * 
 * To enable Google Sheets integration:
 * 1. Open your Google Sheet: https://docs.google.com/spreadsheets/d/1zShiPS7VHCGnzyiHm265z5d8SyygtPasPb65h51yPUE/edit
 * 2. Go to Extensions > Apps Script
 * 3. Paste the code from google_sheets_setup.md (in artifacts)
 * 4. Deploy as Web App (Execute as: Me, Access: Anyone)
 * 5. Copy the web app URL and paste it below
 */
export const GOOGLE_SHEETS_URL = 'https://script.google.com/macros/s/AKfycbwoQj9vByr5gY4ztEeYATNbU7qZLVvGyab3s9weByMhofx8trECu1elHL45C5ivV4Li/exec';
