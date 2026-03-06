// Hospital-specific JavaScript

function handleHospitalRegistration(event) {
    event.preventDefault();
    
    if (!validateForm('hospitalRegistrationForm')) {
        alert('Please fill in all required fields.');
        return;
    }

    const formData = {
        hospitalName: document.getElementById('hospitalName').value,
        branchName: document.getElementById('branchName').value,
        fullAddress: document.getElementById('fullAddress').value,
        city: document.getElementById('city').value,
        hospitalType: document.getElementById('hospitalType').value,
        contactEmail: document.getElementById('contactEmail').value,
        contactPhone: document.getElementById('contactPhone').value,
        registrationDate: new Date().toISOString(),
        status: 'pending' // Awaiting admin approval
    };

    // Save to localStorage (in real app, this would be an API call)
    const hospitals = getFromLocalStorage('hospitals') || [];
    formData.id = Date.now().toString();
    hospitals.push(formData);
    saveToLocalStorage('hospitals', hospitals);

    // Set current hospital session
    saveToLocalStorage('currentHospital', formData);

    alert('Registration successful! Redirecting to dashboard...');
    navigateTo('hospital-dashboard.html');
}

function loadHospitalDashboard() {
    const hospital = getFromLocalStorage('currentHospital');
    
    if (!hospital) {
        alert('Please register first.');
        navigateTo('hospital-register.html');
        return;
    }

    // Update dashboard header with hospital info
    const hospitalNameElement = document.getElementById('hospitalNameDisplay');
    if (hospitalNameElement) {
        hospitalNameElement.textContent = hospital.hospitalName + (hospital.branchName ? ` - ${hospital.branchName}` : '');
    }

    // Load stats
    loadHospitalStats();
    loadRecentOffers();
}

function loadHospitalStats() {
    const offers = getFromLocalStorage('hospitalOffers') || [];
    const activeOffers = offers.filter(o => o.status === 'active' || o.status === 'pending').length;
    const completedOffers = offers.filter(o => o.status === 'completed').length;
    const professionalsHired = new Set(offers.filter(o => o.status === 'completed').map(o => o.professionalId)).size;

    document.getElementById('activeOffersCount').textContent = activeOffers;
    document.getElementById('completedCount').textContent = completedOffers;
    document.getElementById('professionalsHiredCount').textContent = professionalsHired;
}

function loadRecentOffers() {
    const offers = getFromLocalStorage('hospitalOffers') || [];
    const recentOffers = offers.slice(-5).reverse();
    
    const container = document.getElementById('recentOffersList');
    if (!container) return;

    if (recentOffers.length === 0) {
        container.innerHTML = '<p style="color: var(--text-secondary);">No offers posted yet. Create your first staffing requirement above.</p>';
        return;
    }

    container.innerHTML = recentOffers.map(offer => {
        const professional = getProfessionalById(offer.professionalId);
        const role = getRoleById(offer.roleId);
        const statusBadge = getStatusBadge(offer.status);
        
        return `
            <div class="professional-card" style="margin-bottom: 1rem;">
                <div class="professional-header">
                    <div>
                        <h3>${professional ? professional.fullName : 'Unknown'}</h3>
                        <p style="color: var(--text-secondary);">${role ? role.name : 'Unknown Role'}</p>
                    </div>
                    ${statusBadge}
                </div>
                <div class="detail-row">
                    <span class="label">Offered Pay:</span>
                    <span class="value">₹${offer.offeredPay}/day</span>
                </div>
                <div class="detail-row">
                    <span class="label">Duration:</span>
                    <span class="value">${offer.dutyDuration}</span>
                </div>
                <div class="detail-row">
                    <span class="label">Status:</span>
                    <span class="value">${offer.status}</span>
                </div>
            </div>
        `;
    }).join('');
}

function getStatusBadge(status) {
    const badges = {
        'pending': '<span class="availability-badge scheduled">Pending</span>',
        'active': '<span class="availability-badge immediate">Active</span>',
        'accepted': '<span class="verification-badge">Accepted</span>',
        'completed': '<span class="availability-badge" style="background: #D1FAE5; color: #065F46;">Completed</span>',
        'rejected': '<span class="availability-badge" style="background: #FEE2E2; color: #991B1B;">Rejected</span>'
    };
    return badges[status] || '';
}

function showRoleSelection() {
    document.getElementById('postRequirementSection').style.display = 'none';
    document.getElementById('roleSelectionSection').style.display = 'block';
    renderRoles('rolesContainer', handleRoleSelection);
}

function handleRoleSelection(role) {
    // Store selected role
    saveToLocalStorage('selectedRole', role);
    
    // Hide role selection, show professionals section
    document.getElementById('roleSelectionSection').style.display = 'none';
    const professionalsSection = document.getElementById('professionalsSection');
    if (professionalsSection) {
        professionalsSection.style.display = 'block';
    }
    
    // Load professionals for this role
    loadProfessionalsForRole(role.id);
}

function loadProfessionalsForRole(roleId) {
    const professionals = getFromLocalStorage('professionals') || [];
    const eligibleProfessionals = professionals.filter(p => 
        p.verified && 
        p.eligibleRoles && 
        p.eligibleRoles.includes(parseInt(roleId))
    );

    const container = document.getElementById('professionalsContainer');
    if (!container) return;

    if (eligibleProfessionals.length === 0) {
        container.innerHTML = '<p style="color: var(--text-secondary); padding: 2rem; text-align: center;">No verified professionals available for this role at the moment. Please check back later.</p>';
        return;
    }

    container.innerHTML = eligibleProfessionals.map(prof => {
        const distance = calculateDistance(prof.city, getFromLocalStorage('currentHospital')?.city || '');
        const availabilityBadge = prof.availability === 'immediate' 
            ? '<span class="availability-badge immediate">Available Immediately</span>'
            : '<span class="availability-badge scheduled">Scheduled Availability</span>';

        return `
            <div class="professional-card">
                <div class="professional-header">
                    <div class="professional-photo">${prof.fullName.charAt(0).toUpperCase()}</div>
                    <div class="professional-info">
                        <h3>${prof.fullName}</h3>
                        <span class="verification-badge">✓ Verified</span>
                    </div>
                </div>
                <div class="professional-details">
                    <div class="detail-row">
                        <span class="label">Highest Qualification:</span>
                        <span class="value">${prof.highestQualification}</span>
                    </div>
                    <div class="detail-row">
                        <span class="label">Year of Passing:</span>
                        <span class="value">${prof.yearOfPassing}</span>
                    </div>
                    <div class="detail-row">
                        <span class="label">Total Experience:</span>
                        <span class="value">${prof.totalExperience} years</span>
                    </div>
                    <div class="detail-row">
                        <span class="label">City:</span>
                        <span class="value">${prof.city}</span>
                    </div>
                    <div class="detail-row">
                        <span class="label">Distance:</span>
                        <span class="value">${distance} km (estimated)</span>
                    </div>
                    <div style="margin-top: 0.75rem;">
                        ${availabilityBadge}
                    </div>
                </div>
                <div style="margin-top: 1rem;">
                    <strong style="font-size: 0.9rem; color: var(--text-secondary);">Skills:</strong>
                    <p style="margin-top: 0.5rem; font-size: 0.9rem; color: var(--text-primary);">${prof.skillSet || 'Not specified'}</p>
                </div>
                <button class="btn btn-primary btn-block" onclick="showOfferForm('${prof.id}')">
                    Make Offer
                </button>
            </div>
        `;
    }).join('');
}

function calculateDistance(city1, city2) {
    // Simplified distance calculation (in real app, use geolocation API)
    if (city1.toLowerCase() === city2.toLowerCase()) return '0';
    return Math.floor(Math.random() * 50 + 1); // Placeholder
}

function showOfferForm(professionalId) {
    const professional = getProfessionalById(professionalId);
    const selectedRole = getFromLocalStorage('selectedRole');

    if (!professional || !selectedRole) {
        alert('Error loading details. Please try again.');
        return;
    }

    document.getElementById('professionalsSection').style.display = 'none';
    document.getElementById('offerFormSection').style.display = 'block';
    document.getElementById('selectedProfessionalName').textContent = professional.fullName;
    document.getElementById('selectedRoleName').textContent = selectedRole.name;
    document.getElementById('offerFormProfessionalId').value = professionalId;
}

function handleOfferSubmission(event) {
    event.preventDefault();

    const hospital = getFromLocalStorage('currentHospital');
    const selectedRole = getFromLocalStorage('selectedRole');
    const professionalId = document.getElementById('offerFormProfessionalId').value;

    const offer = {
        id: Date.now().toString(),
        hospitalId: hospital.id,
        hospitalName: hospital.hospitalName,
        professionalId: professionalId,
        roleId: selectedRole.id,
        roleName: selectedRole.name,
        offeredPay: document.getElementById('offeredPay').value,
        dutyDuration: document.getElementById('dutyDuration').value,
        natureOfCase: document.getElementById('natureOfCase').value,
        expectedStartTime: document.getElementById('expectedStartTime').value,
        specialInstructions: document.getElementById('specialInstructions').value,
        status: 'pending',
        createdAt: new Date().toISOString()
    };

    // Save offer
    const offers = getFromLocalStorage('hospitalOffers') || [];
    offers.push(offer);
    saveToLocalStorage('hospitalOffers', offers);

    // Also save to professional's offers
    const professionalOffers = getFromLocalStorage('professionalOffers') || [];
    professionalOffers.push(offer);
    saveToLocalStorage('professionalOffers', professionalOffers);

    alert('Offer sent successfully!');
    
    // Reset and go back to dashboard
    document.getElementById('roleSelectionSection').style.display = 'none';
    document.getElementById('professionalsSection').style.display = 'none';
    document.getElementById('offerFormSection').style.display = 'none';
    document.getElementById('postRequirementSection').style.display = 'block';
    
    // Reset form
    document.getElementById('offerForm').reset();
    
    loadHospitalDashboard();
}

function getProfessionalById(id) {
    const professionals = getFromLocalStorage('professionals') || [];
    return professionals.find(p => p.id === id);
}

// Initialize on page load
if (window.location.pathname.includes('hospital-dashboard')) {
    document.addEventListener('DOMContentLoaded', loadHospitalDashboard);
}

