// Admin Panel JavaScript

function loadAdminDashboard() {
    loadStats();
    loadHospitals();
    loadProfessionals();
    loadAllOffers();
}

function loadStats() {
    const hospitals = getFromLocalStorage('hospitals') || [];
    const professionals = getFromLocalStorage('professionals') || [];
    const offers = getFromLocalStorage('hospitalOffers') || [];

    const pendingHospitals = hospitals.filter(h => h.status === 'pending').length;
    const pendingProfessionals = professionals.filter(p => !p.verified).length;
    const activeOffers = offers.filter(o => o.status === 'active' || o.status === 'pending' || o.status === 'accepted').length;

    document.getElementById('pendingVerificationsCount').textContent = pendingHospitals + pendingProfessionals;
    document.getElementById('totalHospitalsCount').textContent = hospitals.length;
    document.getElementById('totalProfessionalsCount').textContent = professionals.length;
    document.getElementById('activeOffersCount').textContent = activeOffers;
}

function showTab(tabName) {
    // Hide all tab contents
    document.querySelectorAll('.tab-content').forEach(tab => {
        tab.style.display = 'none';
    });

    // Remove active class from all tabs
    document.querySelectorAll('[id^="tab"]').forEach(tab => {
        tab.classList.remove('btn-primary');
        tab.classList.add('btn-secondary');
    });

    // Show selected tab
    document.getElementById(`tabContent${tabName.charAt(0).toUpperCase() + tabName.slice(1)}`).style.display = 'block';
    document.getElementById(`tab${tabName.charAt(0).toUpperCase() + tabName.slice(1)}`).classList.remove('btn-secondary');
    document.getElementById(`tab${tabName.charAt(0).toUpperCase() + tabName.slice(1)}`).classList.add('btn-primary');
}

function loadHospitals() {
    const hospitals = getFromLocalStorage('hospitals') || [];
    const container = document.getElementById('hospitalsList');

    if (hospitals.length === 0) {
        container.innerHTML = '<p style="color: var(--text-secondary);">No hospital registrations yet.</p>';
        return;
    }

    container.innerHTML = hospitals.map(hospital => {
        const statusBadge = hospital.status === 'approved' 
            ? '<span class="verification-badge">✓ Approved</span>'
            : '<span class="availability-badge scheduled">⏳ Pending</span>';

        return `
            <div class="professional-card" style="margin-bottom: 1.5rem;">
                <div style="display: flex; justify-content: space-between; align-items: start; margin-bottom: 1rem;">
                    <div>
                        <h3>${hospital.hospitalName}${hospital.branchName ? ` - ${hospital.branchName}` : ''}</h3>
                        <p style="color: var(--text-secondary); font-size: 0.9rem;">${hospital.hospitalType}</p>
                    </div>
                    ${statusBadge}
                </div>
                <div class="detail-row">
                    <span class="label">City:</span>
                    <span class="value">${hospital.city}</span>
                </div>
                <div class="detail-row">
                    <span class="label">Email:</span>
                    <span class="value">${hospital.contactEmail}</span>
                </div>
                <div class="detail-row">
                    <span class="label">Phone:</span>
                    <span class="value">${hospital.contactPhone}</span>
                </div>
                <div class="detail-row">
                    <span class="label">Address:</span>
                    <span class="value">${hospital.fullAddress}</span>
                </div>
                ${hospital.status === 'pending' ? `
                <div class="btn-group" style="margin-top: 1rem;">
                    <button class="btn btn-success" onclick="approveHospital('${hospital.id}')">Approve</button>
                    <button class="btn btn-danger" onclick="rejectHospital('${hospital.id}')">Reject</button>
                </div>
                ` : ''}
            </div>
        `;
    }).join('');
}

function loadProfessionals() {
    const professionals = getFromLocalStorage('professionals') || [];
    const container = document.getElementById('professionalsList');

    if (professionals.length === 0) {
        container.innerHTML = '<p style="color: var(--text-secondary);">No professional registrations yet.</p>';
        return;
    }

    container.innerHTML = professionals.map(professional => {
        const statusBadge = professional.verified 
            ? '<span class="verification-badge">✓ Verified</span>'
            : '<span class="availability-badge scheduled">⏳ Pending Verification</span>';

        const eligibleRoles = (professional.eligibleRoles || []).map(roleId => {
            const role = getRoleById(roleId);
            return role ? role.name : 'Unknown';
        }).join(', ') || 'None selected';

        return `
            <div class="professional-card" style="margin-bottom: 1.5rem;">
                <div style="display: flex; justify-content: space-between; align-items: start; margin-bottom: 1rem;">
                    <div>
                        <h3>${professional.fullName}</h3>
                        <p style="color: var(--text-secondary); font-size: 0.9rem;">${professional.highestQualification}</p>
                    </div>
                    ${statusBadge}
                </div>
                <div class="detail-row">
                    <span class="label">City:</span>
                    <span class="value">${professional.city}</span>
                </div>
                <div class="detail-row">
                    <span class="label">Experience:</span>
                    <span class="value">${professional.totalExperience} years</span>
                </div>
                <div class="detail-row">
                    <span class="label">Email:</span>
                    <span class="value">${professional.email}</span>
                </div>
                <div class="detail-row">
                    <span class="label">Phone:</span>
                    <span class="value">${professional.phone}</span>
                </div>
                ${professional.governmentId ? `
                <div class="detail-row">
                    <span class="label">Registration ID:</span>
                    <span class="value">${professional.governmentId}</span>
                </div>
                ` : ''}
                <div style="margin-top: 0.75rem;">
                    <strong style="font-size: 0.9rem; color: var(--text-secondary);">Eligible Roles:</strong>
                    <p style="margin-top: 0.5rem; font-size: 0.9rem; color: var(--text-primary);">${eligibleRoles}</p>
                </div>
                ${!professional.verified ? `
                <div class="btn-group" style="margin-top: 1rem;">
                    <button class="btn btn-success" onclick="verifyProfessional('${professional.id}')">Verify</button>
                    <button class="btn btn-danger" onclick="rejectProfessional('${professional.id}')">Reject</button>
                </div>
                ` : `
                <button class="btn btn-secondary" onclick="revokeVerification('${professional.id}')" style="margin-top: 1rem;">
                    Revoke Verification
                </button>
                `}
            </div>
        `;
    }).join('');
}

function loadAllOffers() {
    const offers = getFromLocalStorage('hospitalOffers') || [];
    const container = document.getElementById('offersList');

    if (offers.length === 0) {
        container.innerHTML = '<p style="color: var(--text-secondary);">No offers created yet.</p>';
        return;
    }

    // Sort by date (newest first)
    offers.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

    container.innerHTML = offers.map(offer => {
        const professional = getProfessionalById(offer.professionalId);
        const role = getRoleById(offer.roleId);
        const statusBadge = getStatusBadge(offer.status);

        return `
            <div class="professional-card" style="margin-bottom: 1.5rem;">
                <div style="display: flex; justify-content: space-between; align-items: start; margin-bottom: 1rem;">
                    <div>
                        <h3>${role ? role.name : 'Unknown Role'}</h3>
                        <p style="color: var(--text-secondary); font-size: 0.9rem;">
                            ${offer.hospitalName} → ${professional ? professional.fullName : 'Unknown Professional'}
                        </p>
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
                    <span class="label">Nature:</span>
                    <span class="value" style="text-transform: capitalize;">${offer.natureOfCase}</span>
                </div>
                <div class="detail-row">
                    <span class="label">Created:</span>
                    <span class="value">${formatDateTime(offer.createdAt)}</span>
                </div>
            </div>
        `;
    }).join('');
}

// Approval functions
function approveHospital(hospitalId) {
    if (!confirm('Approve this hospital registration?')) return;

    const hospitals = getFromLocalStorage('hospitals') || [];
    const index = hospitals.findIndex(h => h.id === hospitalId);
    if (index > -1) {
        hospitals[index].status = 'approved';
        hospitals[index].approvedAt = new Date().toISOString();
        saveToLocalStorage('hospitals', hospitals);

        // Update current hospital if it's the same one
        const currentHospital = getFromLocalStorage('currentHospital');
        if (currentHospital && currentHospital.id === hospitalId) {
            currentHospital.status = 'approved';
            saveToLocalStorage('currentHospital', currentHospital);
        }

        alert('Hospital approved successfully!');
        loadAdminDashboard();
    }
}

function rejectHospital(hospitalId) {
    const reason = prompt('Enter rejection reason:');
    if (!reason) return;

    const hospitals = getFromLocalStorage('hospitals') || [];
    const index = hospitals.findIndex(h => h.id === hospitalId);
    if (index > -1) {
        hospitals[index].status = 'rejected';
        hospitals[index].rejectionReason = reason;
        hospitals[index].rejectedAt = new Date().toISOString();
        saveToLocalStorage('hospitals', hospitals);
        alert('Hospital registration rejected.');
        loadAdminDashboard();
    }
}

function verifyProfessional(professionalId) {
    if (!confirm('Verify this professional?')) return;

    const professionals = getFromLocalStorage('professionals') || [];
    const index = professionals.findIndex(p => p.id === professionalId);
    if (index > -1) {
        professionals[index].verified = true;
        professionals[index].verifiedAt = new Date().toISOString();
        saveToLocalStorage('professionals', professionals);

        // Update current professional if it's the same one
        const currentProfessional = getFromLocalStorage('currentProfessional');
        if (currentProfessional && currentProfessional.id === professionalId) {
            currentProfessional.verified = true;
            saveToLocalStorage('currentProfessional', currentProfessional);
        }

        alert('Professional verified successfully!');
        loadAdminDashboard();
    }
}

function rejectProfessional(professionalId) {
    const reason = prompt('Enter rejection reason:');
    if (!reason) return;

    const professionals = getFromLocalStorage('professionals') || [];
    const index = professionals.findIndex(p => p.id === professionalId);
    if (index > -1) {
        professionals[index].verified = false;
        professionals[index].rejected = true;
        professionals[index].rejectionReason = reason;
        professionals[index].rejectedAt = new Date().toISOString();
        saveToLocalStorage('professionals', professionals);
        alert('Professional verification rejected.');
        loadAdminDashboard();
    }
}

function revokeVerification(professionalId) {
    if (!confirm('Revoke verification for this professional? They will no longer be visible to hospitals.')) return;

    const professionals = getFromLocalStorage('professionals') || [];
    const index = professionals.findIndex(p => p.id === professionalId);
    if (index > -1) {
        professionals[index].verified = false;
        saveToLocalStorage('professionals', professionals);
        alert('Verification revoked.');
        loadAdminDashboard();
    }
}

function getProfessionalById(id) {
    const professionals = getFromLocalStorage('professionals') || [];
    return professionals.find(p => p.id === id);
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




