# Quick Start Guide - HealthStaff Connect

## Getting Started

1. **Open the Landing Page**
   - Open `index.html` in your web browser
   - You'll see two clear options: Hospital or Freelancer

## Testing the Platform

### Hospital Flow (Recommended Test Path)

1. Click "I represent a Hospital" on the landing page
2. Complete the hospital registration form
3. You'll be redirected to the hospital dashboard
4. Click "Select Role & Find Professionals"
5. Choose a role from the 55 available roles
6. View available professionals (if any are registered)
7. Click "Make Offer" on a professional
8. Fill out the offer form and submit

### Professional/Freelancer Flow

1. Click "I am Looking for Freelancing / Extra Duty" on the landing page
2. Read and accept the legal declaration
3. Complete the professional registration form
4. Select eligible roles (system checks your eligibility)
5. Access your dashboard to view incoming offers

### Admin Panel

1. Open `admin-panel.html` directly
2. View pending verifications
3. Approve/reject hospitals and professionals
4. Monitor all platform activity

## Data Storage

**Note:** This demo uses browser LocalStorage for data persistence. This means:
- Data is stored in your browser
- Clearing browser data will reset the platform
- For production, replace with a backend API

## Testing with Sample Data

To test with sample data, you can:

1. Register a hospital first
2. Register a professional (or multiple)
3. As admin, approve both
4. Have the professional select some roles
5. Go back to hospital dashboard and create an offer
6. View the offer in the professional's dashboard

## Key Features to Test

- ✅ Role selection system (all 55 roles)
- ✅ Professional matching based on roles
- ✅ Offer creation and management
- ✅ Verification workflow
- ✅ Responsive design (try resizing browser)
- ✅ Form validation
- ✅ Navigation between pages

## Browser Compatibility

Works best in:
- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Troubleshooting

**Issues seeing professionals?**
- Make sure you've registered and verified a professional
- Professional must select the role you're looking for
- Professional must be verified (use admin panel)

**Form not submitting?**
- Check that all required fields are filled
- Ensure valid email/phone formats
- Check browser console for errors

**Navigation issues?**
- Make sure all files are in the same directory
- Check that file names match exactly

## Next Steps for Production

1. Replace LocalStorage with backend API
2. Add real authentication system
3. Implement document upload for verification
4. Add email/SMS notifications
5. Integrate payment gateway
6. Add real-time updates
7. Implement rating system
8. Add geolocation-based distance calculation

---

Enjoy testing the platform! 🏥👨‍⚕️




