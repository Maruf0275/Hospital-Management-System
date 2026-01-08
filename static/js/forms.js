// Form-specific JavaScript for Hospital Management System

document.addEventListener('DOMContentLoaded', function() {
    
    // Patient Form Validations
    const patientForm = document.querySelector('form[action*="patient"]');
    if (patientForm) {
        initPatientFormValidation(patientForm);
    }
    
    // Doctor Form Validations
    const doctorForm = document.querySelector('form[action*="doctor"]');
    if (doctorForm) {
        initDoctorFormValidation(doctorForm);
    }
    
    // Appointment Form Validations
    const appointmentForm = document.querySelector('form[action*="appointment"]');
    if (appointmentForm) {
        initAppointmentFormValidation(appointmentForm);
    }
});

// Patient Form Validation
function initPatientFormValidation(form) {
    const emailInput = form.querySelector('input[type="email"]');
    const phoneInput = form.querySelector('input[name*="phone"]');
    const dobInput = form.querySelector('input[type="date"][name*="birth"]');
    
    // Email validation
    if (emailInput) {
        emailInput.addEventListener('blur', function() {
            if (this.value && !validateEmail(this.value)) {
                this.classList.add('is-invalid');
                showFieldError(this, 'Please enter a valid email address.');
            } else {
                this.classList.remove('is-invalid');
                removeFieldError(this);
            }
        });
    }
    
    // Phone validation
    if (phoneInput) {
        phoneInput.addEventListener('input', function() {
            formatPhoneNumber(this);
        });
        
        phoneInput.addEventListener('blur', function() {
            if (this.value && this.value.length < 10) {
                this.classList.add('is-invalid');
                showFieldError(this, 'Phone number must be at least 10 digits.');
            } else {
                this.classList.remove('is-invalid');
                removeFieldError(this);
            }
        });
    }
    
    // Date of birth validation
    if (dobInput) {
        dobInput.addEventListener('change', function() {
            const selectedDate = new Date(this.value);
            const today = new Date();
            const age = Math.floor((today - selectedDate) / (365.25 * 24 * 60 * 60 * 1000));
            
            if (selectedDate > today) {
                this.classList.add('is-invalid');
                showFieldError(this, 'Date of birth cannot be in the future.');
            } else if (age > 150) {
                this.classList.add('is-invalid');
                showFieldError(this, 'Please enter a valid date of birth.');
            } else {
                this.classList.remove('is-invalid');
                removeFieldError(this);
            }
        });
    }
    
    // Form submit validation
    form.addEventListener('submit', function(e) {
        let isValid = true;
        
        // Check all required fields
        const requiredFields = form.querySelectorAll('[required]');
        requiredFields.forEach(function(field) {
            if (!field.value.trim()) {
                field.classList.add('is-invalid');
                isValid = false;
            }
        });
        
        if (!isValid) {
            e.preventDefault();
            alert('Please fill in all required fields.');
        }
    });
}

// Doctor Form Validation
function initDoctorFormValidation(form) {
    const emailInput = form.querySelector('input[type="email"]');
    const phoneInput = form.querySelector('input[name*="phone"]');
    const experienceInput = form.querySelector('input[name*="experience"]');
    const feeInput = form.querySelector('input[name*="fee"]');
    
    // Email validation
    if (emailInput) {
        emailInput.addEventListener('blur', function() {
            if (this.value && !validateEmail(this.value)) {
                this.classList.add('is-invalid');
                showFieldError(this, 'Please enter a valid email address.');
            } else {
                this.classList.remove('is-invalid');
                removeFieldError(this);
            }
        });
    }
    
    // Phone validation
    if (phoneInput) {
        phoneInput.addEventListener('input', function() {
            formatPhoneNumber(this);
        });
    }
    
    // Experience validation
    if (experienceInput) {
        experienceInput.addEventListener('input', function() {
            const value = parseInt(this.value);
            if (value < 0) {
                this.value = 0;
            } else if (value > 70) {
                this.classList.add('is-invalid');
                showFieldError(this, 'Experience years seems unusually high.');
            } else {
                this.classList.remove('is-invalid');
                removeFieldError(this);
            }
        });
    }
    
    // Fee validation
    if (feeInput) {
        feeInput.addEventListener('input', function() {
            const value = parseFloat(this.value);
            if (value < 0) {
                this.value = 0;
            }
        });
    }
    
    // Form submit validation
    form.addEventListener('submit', function(e) {
        const requiredFields = form.querySelectorAll('[required]');
        let isValid = true;
        
        requiredFields.forEach(function(field) {
            if (!field.value.trim()) {
                field.classList.add('is-invalid');
                isValid = false;
            }
        });
        
        if (!isValid) {
            e.preventDefault();
            alert('Please fill in all required fields.');
        }
    });
}

// Appointment Form Validation
function initAppointmentFormValidation(form) {
    const dateInput = form.querySelector('input[type="date"]');
    const timeInput = form.querySelector('input[type="time"]');
    const patientSelect = form.querySelector('select[name*="patient"]');
    const doctorSelect = form.querySelector('select[name*="doctor"]');
    
    // Date validation - only future dates
    if (dateInput) {
        const today = new Date().toISOString().split('T')[0];
        dateInput.setAttribute('min', today);
        
        dateInput.addEventListener('change', function() {
            const selectedDate = new Date(this.value);
            const todayDate = new Date(today);
            
            if (selectedDate < todayDate) {
                this.classList.add('is-invalid');
                showFieldError(this, 'Please select a current or future date.');
            } else {
                this.classList.remove('is-invalid');
                removeFieldError(this);
                
                // Show day of week
                const dayOfWeek = selectedDate.toLocaleDateString('en-US', { weekday: 'long' });
                showFieldInfo(this, `Selected day: ${dayOfWeek}`);
            }
        });
    }
    
    // Time validation - working hours
    if (timeInput) {
        timeInput.addEventListener('change', function() {
            const time = this.value;
            const hour = parseInt(time.split(':')[0]);
            
            if (hour < 8 || hour > 18) {
                this.classList.add('is-invalid');
                showFieldError(this, 'Please select a time between 8:00 AM and 6:00 PM.');
            } else {
                this.classList.remove('is-invalid');
                removeFieldError(this);
            }
        });
    }
    
    // Doctor availability hint
    if (doctorSelect && dateInput) {
        doctorSelect.addEventListener('change', function() {
            const selectedOption = this.options[this.selectedIndex];
            if (selectedOption.value) {
                // In a real application, you would fetch doctor availability via AJAX
                showFieldInfo(dateInput, 'Please check doctor availability before scheduling.');
            }
        });
    }
    
    // Form submit validation
    form.addEventListener('submit', function(e) {
        let isValid = true;
        
        if (patientSelect && !patientSelect.value) {
            patientSelect.classList.add('is-invalid');
            isValid = false;
        }
        
        if (doctorSelect && !doctorSelect.value) {
            doctorSelect.classList.add('is-invalid');
            isValid = false;
        }
        
        if (dateInput && !dateInput.value) {
            dateInput.classList.add('is-invalid');
            isValid = false;
        }
        
        if (timeInput && !timeInput.value) {
            timeInput.classList.add('is-invalid');
            isValid = false;
        }
        
        if (!isValid) {
            e.preventDefault();
            alert('Please fill in all required fields.');
        }
    });
}

// Helper function to show field error
function showFieldError(field, message) {
    removeFieldError(field);
    const errorDiv = document.createElement('div');
    errorDiv.className = 'invalid-feedback';
    errorDiv.textContent = message;
    field.parentNode.appendChild(errorDiv);
}

// Helper function to remove field error
function removeFieldError(field) {
    const existingError = field.parentNode.querySelector('.invalid-feedback');
    if (existingError) {
        existingError.remove();
    }
}

// Helper function to show field info
function showFieldInfo(field, message) {
    removeFieldInfo(field);
    const infoDiv = document.createElement('div');
    infoDiv.className = 'form-text text-info';
    infoDiv.textContent = message;
    field.parentNode.appendChild(infoDiv);
}

// Helper function to remove field info
function removeFieldInfo(field) {
    const existingInfo = field.parentNode.querySelector('.form-text');
    if (existingInfo) {
        existingInfo.remove();
    }
}

// Real-time character counter for textareas
document.addEventListener('DOMContentLoaded', function() {
    const textareas = document.querySelectorAll('textarea');
    textareas.forEach(function(textarea) {
        const maxLength = textarea.getAttribute('maxlength');
        if (maxLength) {
            const counter = document.createElement('div');
            counter.className = 'form-text text-end';
            counter.textContent = `0 / ${maxLength}`;
            textarea.parentNode.appendChild(counter);
            
            textarea.addEventListener('input', function() {
                counter.textContent = `${this.value.length} / ${maxLength}`;
                if (this.value.length > maxLength * 0.9) {
                    counter.classList.add('text-warning');
                } else {
                    counter.classList.remove('text-warning');
                }
            });
        }
    });
});
