// Contact Form JavaScript - contact-form.js

document.addEventListener('DOMContentLoaded', function() {
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        // Form validation and submission
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            if (validateForm()) {
                submitForm();
            }
        });
        
        // Real-time validation
        const inputs = contactForm.querySelectorAll('input, select, textarea');
        inputs.forEach(input => {
            input.addEventListener('blur', validateField);
            input.addEventListener('input', clearErrors);
        });
    }
    
    function validateForm() {
        let isValid = true;
        
        // Required fields validation
        const requiredFields = [
            { id: 'firstName', message: 'Por favor ingresa tu nombre' },
            { id: 'lastName', message: 'Por favor ingresa tu apellido' },
            { id: 'email', message: 'Por favor ingresa un email válido' },
            { id: 'subject', message: 'Por favor selecciona un asunto' },
            { id: 'message', message: 'Por favor ingresa tu mensaje' },
            { id: 'privacy', message: 'Debes aceptar la política de privacidad' }
        ];
        
        requiredFields.forEach(field => {
            const element = document.getElementById(field.id);
            if (!validateField({ target: element })) {
                isValid = false;
            }
        });
        
        return isValid;
    }
    
    function validateField(e) {
        const field = e.target;
        const value = field.value.trim();
        let isValid = true;
        let message = '';
        
        // Clear previous validation states
        field.classList.remove('is-valid', 'is-invalid');
        
        switch (field.id) {
            case 'firstName':
            case 'lastName':
                if (!value) {
                    message = `Por favor ingresa tu ${field.id === 'firstName' ? 'nombre' : 'apellido'}`;
                    isValid = false;
                } else if (value.length < 2) {
                    message = 'Debe tener al menos 2 caracteres';
                    isValid = false;
                }
                break;
                
            case 'email':
                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (!value) {
                    message = 'Por favor ingresa tu email';
                    isValid = false;
                } else if (!emailRegex.test(value)) {
                    message = 'Por favor ingresa un email válido';
                    isValid = false;
                }
                break;
                
            case 'phone':
                // Phone is optional, but if provided, validate format
                if (value) {
                    const phoneRegex = /^[\+]?[0-9\s\-\(\)]{10,}$/;
                    if (!phoneRegex.test(value)) {
                        message = 'Por favor ingresa un teléfono válido';
                        isValid = false;
                    }
                }
                break;
                
            case 'subject':
                if (!value) {
                    message = 'Por favor selecciona un asunto';
                    isValid = false;
                }
                break;
                
            case 'message':
                if (!value) {
                    message = 'Por favor ingresa tu mensaje';
                    isValid = false;
                } else if (value.length < 10) {
                    message = 'El mensaje debe tener al menos 10 caracteres';
                    isValid = false;
                }
                break;
                
            case 'privacy':
                if (!field.checked) {
                    message = 'Debes aceptar la política de privacidad';
                    isValid = false;
                }
                break;
        }
        
        // Update field validation state
        if (isValid) {
            field.classList.add('is-valid');
        } else {
            field.classList.add('is-invalid');
        }
        
        // Update error message
        const errorElement = document.getElementById(field.id + 'Error') || 
                           field.parentNode.querySelector('.invalid-feedback');
        if (errorElement) {
            errorElement.textContent = message;
        }
        
        return isValid;
    }
    
    function clearErrors(e) {
        const field = e.target;
        if (field.classList.contains('is-invalid') && field.value.trim()) {
            setTimeout(() => validateField(e), 500);
        }
    }
    
    function submitForm() {
        const submitButton = contactForm.querySelector('button[type="submit"]');
        const originalText = submitButton.innerHTML;
        
        // Show loading state
        submitButton.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Enviando...';
        submitButton.disabled = true;
        
        // Simulate form submission (replace with actual API call)
        setTimeout(() => {
            showSuccessMessage();
            contactForm.reset();
            clearAllValidationStates();
            
            // Reset button
            submitButton.innerHTML = originalText;
            submitButton.disabled = false;
        }, 2000);
    }
    
    function showSuccessMessage() {
        // Create success alert
        const alertDiv = document.createElement('div');
        alertDiv.className = 'alert alert-success alert-dismissible fade show mt-3';
        alertDiv.innerHTML = `
            <i class="fas fa-check-circle"></i>
            <strong>¡Mensaje enviado exitosamente!</strong> 
            Nos pondremos en contacto contigo pronto.
            <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
        `;
        
        // Insert before form
        contactForm.parentNode.insertBefore(alertDiv, contactForm);
        
        // Auto remove after 5 seconds
        setTimeout(() => {
            if (alertDiv.parentNode) {
                alertDiv.remove();
            }
        }, 5000);
        
        // Scroll to success message
        alertDiv.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
    
    function clearAllValidationStates() {
        const fields = contactForm.querySelectorAll('.is-valid, .is-invalid');
        fields.forEach(field => {
            field.classList.remove('is-valid', 'is-invalid');
        });
    }
    
    // Phone number formatting
    const phoneInput = document.getElementById('phone');
    if (phoneInput) {
        phoneInput.addEventListener('input', function(e) {
            let value = e.target.value.replace(/\D/g, '');
            if (value.length > 10) {
                value = value.substring(0, 10);
            }
            
            if (value.length >= 6) {
                value = value.replace(/(\d{3})(\d{3})(\d{4})/, '$1 $2 $3');
            } else if (value.length >= 3) {
                value = value.replace(/(\d{3})(\d+)/, '$1 $2');
            }
            
            e.target.value = value;
        });
    }
    
    // Character counter for message
    const messageTextarea = document.getElementById('message');
    if (messageTextarea) {
        const maxLength = 1000;
        
        // Create counter element
        const counterDiv = document.createElement('div');
        counterDiv.className = 'character-counter text-muted small mt-2';
        counterDiv.textContent = `0/${maxLength} caracteres`;
        messageTextarea.parentNode.appendChild(counterDiv);
        
        messageTextarea.addEventListener('input', function(e) {
            const currentLength = e.target.value.length;
            counterDiv.textContent = `${currentLength}/${maxLength} caracteres`;
            
            if (currentLength > maxLength * 0.9) {
                counterDiv.classList.add('text-warning');
            } else {
                counterDiv.classList.remove('text-warning');
            }
            
            if (currentLength >= maxLength) {
                counterDiv.classList.add('text-danger');
                e.target.value = e.target.value.substring(0, maxLength);
            } else {
                counterDiv.classList.remove('text-danger');
            }
        });
    }
});