// Freelancer-specific JavaScript

function handleFreelancerRegistration(event) {
    event.preventDefault();

    // Check if declaration was accepted
    const declaration = getFromLocalStorage('declarationAccepted');
    if (!declaration || !declaration.accepted) {
        alert('Please acknowledge the legal declaration first.');
        navigateTo('freelancer-warning.html');
        return;
    }

    if (!validateForm('freelancerRegistrationForm')) {
        alert('Please fill in all required fields.');
        return;
    }

    const formData = {
        fullName: document.getElementById('fullName').value,
        email: document.getElementById('email').value,
        phone: document.getElementById('phone').value,
        city: document.getElementById('city').value,
        governmentId: document.getElementById('governmentId').value || null,
        highestQualification: document.getElementById('highestQualification').value,
        yearOfPassing: document.getElementById('yearOfPassing').value,
        totalExperience: parseFloat(document.getElementById('totalExperience').value),
        skillSet: document.getElementById('skillSet').value,
        maxTravelDistance: parseInt(document.getElementById('maxTravelDistance').value),
        availabilityType: document.getElementById('availabilityType').value,
        availabilityDetails: document.getElementById('availabilityDetails').value || null,
        registrationDate: new Date().toISOString(),
        verified: false, // Awaiting admin verification
        eligibleRoles: [] // Will be set during role selection
    };

    // Save to localStorage
    formData.id = Date.now().toString();
    const professionals = getFromLocalStorage('professionals') || [];
    professionals.push(formData);
    saveToLocalStorage('professionals', professionals);

    // Set current professional session
    saveToLocalStorage('currentProfessional', formData);

    navigateTo('freelancer-role-selection.html');
}

function loadRoleSelection() {
    const professional = getFromLocalStorage('currentProfessional');
    
    if (!professional) {
        alert('Please complete registration first.');
        navigateTo('freelancer-register.html');
        return;
    }

    // Display professional info
    document.getElementById('professionalName').textContent = professional.fullName;
    
    // Render all roles with eligibility check
    renderRolesWithEligibility('rolesContainer', professional);
}

function renderRolesWithEligibility(containerId, professional) {
    const container = document.getElementById(containerId);
    if (!container) return;

    // Group roles by category
    const categories = {};
    ROLES.forEach(role => {
        if (!categories[role.category]) {
            categories[role.category] = [];
        }
        categories[role.category].push(role);
    });

    container.innerHTML = '';

    // Instructions
    const instructions = document.createElement('div');
    instructions.className = 'info-box';
    instructions.innerHTML = `
        <p><strong>Role Selection Guidelines:</strong></p>
        <ul style="margin-left: 1.5rem; margin-top: 0.5rem;">
            <li>Select only roles for which you have relevant qualifications and experience</li>
            <li>Each role has specific requirements - ensure you meet them before selecting</li>
            <li>Your selections will be verified during the approval process</li>
            <li>You can select multiple roles if you're eligible for them</li>
        </ul>
    `;
    container.appendChild(instructions);

    Object.keys(categories).sort().forEach(category => {
        const categoryTitle = document.createElement('h3');
        categoryTitle.textContent = category;
        categoryTitle.style.marginTop = '2rem';
        categoryTitle.style.marginBottom = '1rem';
        categoryTitle.style.fontSize = '1.2rem';
        categoryTitle.style.color = 'var(--text-primary)';
        container.appendChild(categoryTitle);

        categories[category].forEach(role => {
            const roleCard = document.createElement('div');
            roleCard.className = 'role-card';
            roleCard.id = `role-${role.id}`;
            
            const isEligible = checkRoleEligibility(role, professional);
            const selectedRoles = professional.eligibleRoles || [];
            const isSelected = selectedRoles.includes(role.id);
            
            roleCard.classList.toggle('selected', isSelected);
            
            if (!isEligible) {
                roleCard.style.opacity = '0.6';
                roleCard.style.cursor = 'not-allowed';
            }

            roleCard.innerHTML = `
                <h3>${role.name} ${isSelected ? '✓' : ''}</h3>
                <p>${role.description}</p>
                ${!isEligible ? '<p style="color: var(--warning-orange); margin-top: 0.5rem; font-size: 0.85rem;"><strong>Note:</strong> You may not meet the minimum requirements for this role.</p>' : ''}
            `;

            if (isEligible) {
                roleCard.onclick = () => toggleRoleSelection(role.id, professional);
            } else {
                roleCard.onclick = () => alert('You may not meet the eligibility criteria for this role. Please ensure you have the required qualifications and experience.');
            }

            container.appendChild(roleCard);
        });
    });

    // Continue button
    const continueBtn = document.createElement('div');
    continueBtn.style.marginTop = '2rem';
    continueBtn.innerHTML = `
        <button class="btn btn-primary btn-block" onclick="proceedToDashboard()">
            Continue to Dashboard
        </button>
    `;
    container.appendChild(continueBtn);
}

function checkRoleEligibility(role, professional) {
    // Basic eligibility check based on experience and qualification
    // In a real app, this would be more sophisticated
    
    // Critical care roles require more experience
    if (role.category === 'Critical Care' || role.category === 'Respiratory') {
        return professional.totalExperience >= 2;
    }
    
    // Operation theatre roles require specific experience
    if (role.category === 'Operation Theatre') {
        return professional.totalExperience >= 1.5;
    }
    
    // Emergency roles require some experience
    if (role.category === 'Emergency' || role.category === 'Emergency Response') {
        return professional.totalExperience >= 1;
    }
    
    // Basic roles - minimal requirements
    return professional.totalExperience >= 0.5;
}

function toggleRoleSelection(roleId, professional) {
    if (!professional.eligibleRoles) {
        professional.eligibleRoles = [];
    }

    const index = professional.eligibleRoles.indexOf(roleId);
    const roleCard = document.getElementById(`role-${roleId}`);

    if (index > -1) {
        // Deselect
        professional.eligibleRoles.splice(index, 1);
        roleCard.classList.remove('selected');
    } else {
        // Select
        professional.eligibleRoles.push(roleId);
        roleCard.classList.add('selected');
    }

    // Update stored professional data
    const professionals = getFromLocalStorage('professionals') || [];
    const profIndex = professionals.findIndex(p => p.id === professional.id);
    if (profIndex > -1) {
        professionals[profIndex].eligibleRoles = professional.eligibleRoles;
        saveToLocalStorage('professionals', professionals);
        saveToLocalStorage('currentProfessional', professionals[profIndex]);
    }
}

function proceedToDashboard() {
    const professional = getFromLocalStorage('currentProfessional');
    
    if (!professional.eligibleRoles || professional.eligibleRoles.length === 0) {
        if (!confirm('You haven\'t selected any roles. You can still select roles later from your dashboard. Continue?')) {
            return;
        }
    }

    navigateTo('freelancer-dashboard.html');
}

function loadFreelancerDashboard() {
    const professional = getFromLocalStorage('currentProfessional');
    
    if (!professional) {
        alert('Please complete registration first.');
        navigateTo('freelancer-register.html');
        return;
    }

    // Update dashboard header
    document.getElementById('professionalNameDisplay').textContent = professional.fullName;
    document.getElementById('verificationStatus').textContent = professional.verified 
        ? '✓ Verified' 
        : '⏳ Pending Verification';
    document.getElementById('verificationStatus').className = professional.verified 
        ? 'verification-badge' 
        : 'availability-badge scheduled';

    // Load offers
    loadProfessionalOffers();
    
    // Load stats
    loadProfessionalStats();
}

function loadProfessionalOffers() {
    const professional = getFromLocalStorage('currentProfessional');
    const allOffers = getFromLocalStorage('professionalOffers') || [];
    
    // Filter offers for this professional
    const myOffers = allOffers.filter(offer => offer.professionalId === professional.id);
    
    // Sort by date (newest first)
    myOffers.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

    const container = document.getElementById('offersList');
    if (!container) return;

    if (myOffers.length === 0) {
        container.innerHTML = `
            <div style="text-align: center; padding: 3rem; color: var(--text-secondary);">
                <p style="font-size: 1.1rem; margin-bottom: 0.5rem;">No offers received yet</p>
                <p>Hospitals will send you offers for roles you're eligible for. Check back later!</p>
            </div>
        `;
        return;
    }

    container.innerHTML = myOffers.map(offer => {
        const role = getRoleById(offer.roleId);
        const statusBadge = getOfferStatusBadge(offer.status);
        
        return `
            <div class="professional-card" style="margin-bottom: 1.5rem;">
                <div style="display: flex; justify-content: space-between; align-items: start; margin-bottom: 1rem;">
                    <div>
                        <h3 style="font-size: 1.2rem; margin-bottom: 0.25rem;">${role ? role.name : 'Unknown Role'}</h3>
                        <p style="color: var(--text-secondary); font-size: 0.9rem;">${offer.hospitalName}</p>
                    </div>
                    ${statusBadge}
                </div>
                
                <div class="offer-details">
                    <div class="offer-item">
                        <span class="label">Offered Pay:</span>
                        <span class="value">₹${offer.offeredPay}/day</span>
                    </div>
                    <div class="offer-item">
                        <span class="label">Duty Duration:</span>
                        <span class="value">${offer.dutyDuration}</span>
                    </div>
                    <div class="offer-item">
                        <span class="label">Nature of Case:</span>
                        <span class="value" style="text-transform: capitalize;">${offer.natureOfCase}</span>
                    </div>
                    <div class="offer-item">
                        <span class="label">Expected Start:</span>
                        <span class="value">${formatDateTime(offer.expectedStartTime)}</span>
                    </div>
                    ${offer.specialInstructions ? `
                    <div class="offer-item" style="flex-direction: column; align-items: flex-start;">
                        <span class="label">Special Instructions:</span>
                        <span class="value" style="margin-top: 0.5rem;">${offer.specialInstructions}</span>
                    </div>
                    ` : ''}
                </div>

                ${offer.status === 'pending' ? `
                <div class="btn-group" style="margin-top: 1rem;">
                    <button class="btn btn-success" onclick="acceptOffer('${offer.id}')">Accept Offer</button>
                    <button class="btn btn-danger" onclick="rejectOffer('${offer.id}')">Reject Offer</button>
                </div>
                ` : ''}
            </div>
        `;
    }).join('');
}

function getOfferStatusBadge(status) {
    const badges = {
        'pending': '<span class="availability-badge scheduled">Pending Your Response</span>',
        'accepted': '<span class="verification-badge">Accepted</span>',
        'rejected': '<span class="availability-badge" style="background: #FEE2E2; color: #991B1B;">Rejected</span>',
        'completed': '<span class="availability-badge" style="background: #D1FAE5; color: #065F46;">Completed</span>',
        'cancelled': '<span class="availability-badge" style="background: #FEE2E2; color: #991B1B;">Cancelled</span>'
    };
    return badges[status] || '<span class="availability-badge scheduled">' + status + '</span>';
}

function acceptOffer(offerId) {
    if (!confirm('Are you sure you want to accept this offer? You will be expected to report at the specified time.')) {
        return;
    }

    updateOfferStatus(offerId, 'accepted');
    alert('Offer accepted! The hospital has been notified.');
    loadFreelancerDashboard();
}

function rejectOffer(offerId) {
    if (!confirm('Are you sure you want to reject this offer?')) {
        return;
    }

    updateOfferStatus(offerId, 'rejected');
    alert('Offer rejected.');
    loadFreelancerDashboard();
}

function updateOfferStatus(offerId, status) {
    // Update in professional offers
    const professionalOffers = getFromLocalStorage('professionalOffers') || [];
    const offerIndex = professionalOffers.findIndex(o => o.id === offerId);
    if (offerIndex > -1) {
        professionalOffers[offerIndex].status = status;
        professionalOffers[offerIndex].updatedAt = new Date().toISOString();
        saveToLocalStorage('professionalOffers', professionalOffers);
    }

    // Update in hospital offers
    const hospitalOffers = getFromLocalStorage('hospitalOffers') || [];
    const hospitalOfferIndex = hospitalOffers.findIndex(o => o.id === offerId);
    if (hospitalOfferIndex > -1) {
        hospitalOffers[hospitalOfferIndex].status = status;
        hospitalOffers[hospitalOfferIndex].updatedAt = new Date().toISOString();
        saveToLocalStorage('hospitalOffers', hospitalOffers);
    }
}

function loadProfessionalStats() {
    const professional = getFromLocalStorage('currentProfessional');
    const allOffers = getFromLocalStorage('professionalOffers') || [];
    const myOffers = allOffers.filter(offer => offer.professionalId === professional.id);
    
    const pendingOffers = myOffers.filter(o => o.status === 'pending').length;
    const acceptedOffers = myOffers.filter(o => o.status === 'accepted').length;
    const completedDuties = myOffers.filter(o => o.status === 'completed').length;
    const eligibleRolesCount = (professional.eligibleRoles || []).length;

    document.getElementById('pendingOffersCount').textContent = pendingOffers;
    document.getElementById('acceptedOffersCount').textContent = acceptedOffers;
    document.getElementById('completedDutiesCount').textContent = completedDuties;
    document.getElementById('eligibleRolesCount').textContent = eligibleRolesCount;
}

function formatDateTime(dateTimeString) {
    if (!dateTimeString) return 'Not specified';
    const date = new Date(dateTimeString);
    return date.toLocaleString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });
}

// Initialize on page load
if (window.location.pathname.includes('freelancer-dashboard')) {
    document.addEventListener('DOMContentLoaded', loadFreelancerDashboard);
}




