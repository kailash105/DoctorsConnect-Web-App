// Navigation utility
function navigateTo(page) {
    window.location.href = page;
}

// Role definitions - All 55 roles as specified
const ROLES = [
    // Basic Care Roles (1-7)
    { id: 1, name: 'Duty Care Provider', category: 'Basic Care', description: 'General duty care and patient assistance' },
    { id: 2, name: 'Ward Care Staff', category: 'Basic Care', description: 'Support staff for general ward duties' },
    { id: 3, name: 'OPD Support Staff', category: 'Basic Care', description: 'Outpatient department support and coordination' },
    { id: 4, name: 'Night Duty Support Staff', category: 'Basic Care', description: 'Overnight patient care and monitoring' },
    { id: 5, name: 'Emergency Ward Support Staff', category: 'Emergency', description: 'Support in emergency department operations' },
    { id: 6, name: 'Patient Monitoring Staff', category: 'Basic Care', description: 'Continuous patient observation and monitoring' },
    { id: 7, name: 'Shift Replacement Staff', category: 'Basic Care', description: 'Flexible shift coverage for regular staff' },

    // Emergency & Critical Care (8-12)
    { id: 8, name: 'Emergency Response Support Staff', category: 'Emergency', description: 'Immediate response team for emergencies' },
    { id: 9, name: 'Triage Assistance Staff', category: 'Emergency', description: 'Support in patient triage and prioritization' },
    { id: 10, name: 'Critical Care Support Staff', category: 'Critical Care', description: 'Support in critical care units' },
    { id: 11, name: 'ICU Shift Support Staff', category: 'Critical Care', description: 'Intensive care unit shift support' },
    { id: 12, name: 'HDU Support Staff', category: 'Critical Care', description: 'High dependency unit support staff' },

    // Respiratory Care (13-16)
    { id: 13, name: 'Ventilator Handling Professional', category: 'Respiratory', description: 'Trained in ventilator operation and monitoring' },
    { id: 14, name: 'Oxygen Therapy Support Staff', category: 'Respiratory', description: 'Oxygen administration and equipment management' },
    { id: 15, name: 'Airway Management Assistance Staff', category: 'Respiratory', description: 'Support in airway management procedures' },
    { id: 16, name: 'Respiratory Equipment Support Staff', category: 'Respiratory', description: 'Maintenance and operation of respiratory equipment' },

    // Nursing Support (17-21)
    { id: 17, name: 'Inpatient Nursing Support', category: 'Nursing', description: 'Support for inpatient nursing care' },
    { id: 18, name: 'Emergency Nursing Support', category: 'Nursing', description: 'Emergency department nursing assistance' },
    { id: 19, name: 'Post-Procedure Care Staff', category: 'Nursing', description: 'Care after surgical or medical procedures' },
    { id: 20, name: 'Post-ICU Transition Care Staff', category: 'Nursing', description: 'Support during ICU discharge transition' },
    { id: 21, name: 'Isolation Ward Support Staff', category: 'Nursing', description: 'Specialized care in isolation units' },

    // Operation Theatre (22-27)
    { id: 22, name: 'Operation Theatre Assistant', category: 'Operation Theatre', description: 'General OT assistance and support' },
    { id: 23, name: 'Procedure Assistance Staff', category: 'Operation Theatre', description: 'Support during surgical procedures' },
    { id: 24, name: 'Instrument Handling Assistant', category: 'Operation Theatre', description: 'Sterile instrument preparation and handling' },
    { id: 25, name: 'Sterilization & Equipment Readiness Staff', category: 'Operation Theatre', description: 'Equipment sterilization and setup' },
    { id: 26, name: 'OT Circulation Support Staff', category: 'Operation Theatre', description: 'Circulation and coordination in OT' },
    { id: 27, name: 'Recovery Room Support Staff', category: 'Operation Theatre', description: 'Post-operative recovery room care' },

    // Diagnostics (28-31)
    { id: 28, name: 'Sample Collection Staff', category: 'Diagnostics', description: 'Biological sample collection and handling' },
    { id: 29, name: 'Diagnostic Procedure Support Staff', category: 'Diagnostics', description: 'Support during diagnostic procedures' },
    { id: 30, name: 'Imaging Room Support Staff', category: 'Diagnostics', description: 'Radiology and imaging department support' },
    { id: 31, name: 'Patient Preparation Staff (Diagnostics)', category: 'Diagnostics', description: 'Patient preparation for diagnostic tests' },

    // Pharmacy (32-34)
    { id: 32, name: 'Medication Dispensing Support Staff', category: 'Pharmacy', description: 'Assistance in medication dispensing' },
    { id: 33, name: 'Pharmacy Shift Support Staff', category: 'Pharmacy', description: 'Pharmacy operations during shifts' },
    { id: 34, name: 'Medication Inventory & Handover Staff', category: 'Pharmacy', description: 'Inventory management and shift handover' },

    // Transport & Mobility (35-37)
    { id: 35, name: 'Patient Transfer Staff', category: 'Transport', description: 'Safe patient transfer within facility' },
    { id: 36, name: 'In-Hospital Transport Support', category: 'Transport', description: 'Internal transportation coordination' },
    { id: 37, name: 'Emergency Mobility Assistance Staff', category: 'Transport', description: 'Emergency patient movement support' },

    // Infection Control (38-40)
    { id: 38, name: 'Infection Control Support Staff', category: 'Infection Control', description: 'Infection prevention and control protocols' },
    { id: 39, name: 'PPE & Isolation Protocol Staff', category: 'Infection Control', description: 'PPE management and isolation procedures' },
    { id: 40, name: 'Biomedical Waste Handling Staff', category: 'Infection Control', description: 'Safe disposal of biomedical waste' },

    // Administrative & Coordination (41-44)
    { id: 41, name: 'Admission & Discharge Support Staff', category: 'Administrative', description: 'Support in admission and discharge processes' },
    { id: 42, name: 'Medical Records & Documentation Support', category: 'Administrative', description: 'Documentation and record maintenance' },
    { id: 43, name: 'Shift Coordination Support Staff', category: 'Administrative', description: 'Shift scheduling and coordination' },
    { id: 44, name: 'Emergency Backup Staff (On-Call)', category: 'Administrative', description: 'On-call emergency backup support' },

    // Patient Care Attendants (45-48)
    { id: 45, name: 'Patient Care Attendant', category: 'Patient Care', description: 'General patient care and assistance' },
    { id: 46, name: 'Bedside Assistance Staff', category: 'Patient Care', description: 'Direct bedside care and support' },
    { id: 47, name: 'Elderly & Assisted Care Support', category: 'Patient Care', description: 'Specialized care for elderly patients' },
    { id: 48, name: 'Palliative Care Support Staff', category: 'Patient Care', description: 'End-of-life care and comfort support' },

    // Equipment & Monitoring (49-50)
    { id: 49, name: 'Medical Equipment Handling Staff', category: 'Equipment', description: 'Medical equipment operation and maintenance' },
    { id: 50, name: 'ICU Equipment Monitoring Staff', category: 'Equipment', description: 'ICU equipment monitoring and alerts' },

    // Emergency Response (51-55)
    { id: 51, name: 'Code Blue Support Staff', category: 'Emergency Response', description: 'Code Blue emergency response team' },
    { id: 52, name: 'Emergency Crash Cart Support Staff', category: 'Emergency Response', description: 'Crash cart preparation and management' },
    { id: 53, name: 'Continuous Observation Staff', category: 'Monitoring', description: '24/7 patient observation and reporting' },
    { id: 54, name: 'Blood Bank Support Staff', category: 'Blood Bank', description: 'Blood bank operations and support' },
    { id: 55, name: 'Transfusion Assistance Staff', category: 'Blood Bank', description: 'Blood transfusion procedure support' }
];

// Store role data globally
window.ROLES = ROLES;

// Utility function to get role by ID
function getRoleById(id) {
    return ROLES.find(role => role.id === parseInt(id));
}

// Utility function to render roles
function renderRoles(containerId, onSelect, selectedRoleId = null) {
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
            roleCard.className = `role-card ${selectedRoleId === role.id ? 'selected' : ''}`;
            roleCard.innerHTML = `
                <h3>${role.name}</h3>
                <p>${role.description}</p>
            `;
            roleCard.onclick = () => onSelect(role);
            container.appendChild(roleCard);
        });
    });
}

// Form validation utilities
function validateForm(formId) {
    const form = document.getElementById(formId);
    if (!form) return false;

    const requiredFields = form.querySelectorAll('[required]');
    let isValid = true;

    requiredFields.forEach(field => {
        if (!field.value.trim()) {
            isValid = false;
            field.style.borderColor = 'var(--error-red)';
        } else {
            field.style.borderColor = 'var(--border-color)';
        }
    });

    return isValid;
}

// Local storage utilities
function saveToLocalStorage(key, data) {
    try {
        localStorage.setItem(key, JSON.stringify(data));
    } catch (e) {
        console.error('Error saving to localStorage:', e);
    }
}

function getFromLocalStorage(key) {
    try {
        const data = localStorage.getItem(key);
        return data ? JSON.parse(data) : null;
    } catch (e) {
        console.error('Error reading from localStorage:', e);
        return null;
    }
}

// Initialize page-specific scripts
document.addEventListener('DOMContentLoaded', function() {
    // Check if we're on a specific page and run its initialization
    const page = window.location.pathname.split('/').pop();
    
    if (page === 'hospital-register.html' || page.includes('hospital')) {
        // Hospital-specific initialization if needed
    }
    
    if (page === 'freelancer-warning.html' || page.includes('freelancer')) {
        // Freelancer-specific initialization if needed
    }
});




