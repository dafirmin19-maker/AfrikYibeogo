document.addEventListener('DOMContentLoaded', function() {
    // Form elements
    const form = document.getElementById('registrationForm');
    const steps = document.querySelectorAll('.form-step');
    const progressSteps = document.querySelectorAll('.progress-step');
    const progressFill = document.getElementById('progressFill');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const submitBtn = document.getElementById('submitBtn');
    
    let currentStep = 1;
    const totalSteps = steps.length;
    let selectedSystem = null;
    
    // Initialize
    updateStepDisplay();
    
    // System Selection (Progressive Disclosure)
    document.querySelectorAll('.system-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            selectedSystem = this.dataset.system;
            
            // Visual feedback
            document.querySelectorAll('.system-btn').forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            
            // Load appropriate fields
            loadSystemFields(selectedSystem);
        });
    });
    
    function loadSystemFields(system) {
        const container = document.getElementById('systemFields');
        
        if (system === 'lmd') {
            container.innerHTML = `
                <div class="form-group">
                    <label for="currentLevel">Niveau d'études actuel <span class="required">*</span></label>
                    <div class="input-wrapper">
                        <svg class="icon"><use href="#icon-graduation"></use></svg>
                        <select id="currentLevel" class="form-input" required>
                            <option value="">Sélectionnez votre niveau</option>
                            <option value="terminale">Terminale</option>
                            <option value="bac">Baccalauréat obtenu</option>
                            <option value="licence1">Licence 1</option>
                            <option value="licence2">Licence 2</option>
                            <option value="licence3">Licence 3</option>
                            <option value="master1">Master 1</option>
                            <option value="master2">Master 2</option>
                            <option value="doctorat">Doctorat</option>
                        </select>
                    </div>
                    <span class="error-message"></span>
                </div>
                
                <div class="form-group">
                    <label for="currentInstitution">Établissement actuel <span class="required">*</span></label>
                    <div class="input-wrapper">
                        <svg class="icon"><use href="#icon-university"></use></svg>
                        <input type="text" id="currentInstitution" class="form-input" placeholder="Ex: Université Joseph Ki-Zerbo" required>
                    </div>
                    <span class="error-message"></span>
                </div>
                
                <div class="form-group">
                    <label for="studyField">Domaine d'études <span class="required">*</span></label>
                    <div class="input-wrapper">
                        <svg class="icon"><use href="#icon-book"></use></svg>
                        <select id="studyField" class="form-input" required>
                            <option value="">Sélectionnez</option>
                            <option value="sciences">Sciences et Technologies</option>
                            <option value="informatique">Informatique</option>
                            <option value="medecine">Médecine et Santé</option>
                            <option value="economie">Économie et Gestion</option>
                            <option value="droit">Droit</option>
                            <option value="lettres">Lettres et Sciences Humaines</option>
                            <option value="education">Sciences de l'Éducation</option>
                            <option value="agriculture">Agriculture</option>
                        </select>
                    </div>
                    <span class="error-message"></span>
                </div>
                
                <div class="form-group">
                    <label for="destinationCountry">Pays de destination <span class="required">*</span></label>
                    <div class="input-wrapper">
                        <svg class="icon"><use href="#icon-map-marked"></use></svg>
                        <select id="destinationCountry" class="form-input" required>
                            <option value="">Sélectionnez</option>
                            <option value="BF">Burkina Faso</option>
                            <option value="SN">Sénégal</option>
                            <option value="CI">Côte d'Ivoire</option>
                            <option value="ML">Mali</option>
                            <option value="NE">Niger</option>
                            <option value="TG">Togo</option>
                            <option value="BJ">Bénin</option>
                            <option value="CM">Cameroun</option>
                            <option value="MA">Maroc</option>
                            <option value="TN">Tunisie</option>
                        </select>
                    </div>
                    <span class="helper-text">Vous pourrez ajouter plus de pays après l'inscription</span>
                    <span class="error-message"></span>
                </div>
            `;
        } else if (system === 'british') {
            container.innerHTML = `
                <div class="form-group">
                    <label for="currentLevel">Current Education Level <span class="required">*</span></label>
                    <div class="input-wrapper">
                        <svg class="icon"><use href="#icon-graduation"></use></svg>
                        <select id="currentLevel" class="form-input" required>
                            <option value="">Select your level</option>
                            <option value="o-levels">O-Levels / WAEC</option>
                            <option value="a-levels">A-Levels</option>
                            <option value="year1">Year 1 / 100 Level</option>
                            <option value="year2">Year 2 / 200 Level</option>
                            <option value="year3">Year 3 / 300 Level</option>
                            <option value="year4">Year 4 / 400 Level</option>
                            <option value="masters">Master's Degree</option>
                            <option value="phd">PhD</option>
                        </select>
                    </div>
                    <span class="error-message"></span>
                </div>
                
                <div class="form-group">
                    <label for="currentInstitution">Current Institution <span class="required">*</span></label>
                    <div class="input-wrapper">
                        <svg class="icon"><use href="#icon-university"></use></svg>
                        <input type="text" id="currentInstitution" class="form-input" placeholder="E.g., University of Lagos" required>
                    </div>
                    <span class="error-message"></span>
                </div>
                
                <div class="form-group">
                    <label for="studyField">Field of Study <span class="required">*</span></label>
                    <div class="input-wrapper">
                        <svg class="icon"><use href="#icon-book"></use></svg>
                        <select id="studyField" class="form-input" required>
                            <option value="">Select</option>
                            <option value="sciences">Science and Technology</option>
                            <option value="informatique">Computer Science</option>
                            <option value="medecine">Medicine and Health</option>
                            <option value="economie">Economics and Management</option>
                            <option value="droit">Law</option>
                            <option value="lettres">Arts and Humanities</option>
                            <option value="education">Education Sciences</option>
                            <option value="agriculture">Agriculture</option>
                        </select>
                    </div>
                    <span class="error-message"></span>
                </div>
                
                <div class="form-group">
                    <label for="destinationCountry">Destination Country <span class="required">*</span></label>
                    <div class="input-wrapper">
                        <svg class="icon"><use href="#icon-map-marked"></use></svg>
                        <select id="destinationCountry" class="form-input" required>
                            <option value="">Select</option>
                            <option value="GH">Ghana</option>
                            <option value="NG">Nigeria</option>
                            <option value="KE">Kenya</option>
                            <option value="ZA">South Africa</option>
                            <option value="UG">Uganda</option>
                            <option value="TZ">Tanzania</option>
                            <option value="RW">Rwanda</option>
                            <option value="ET">Ethiopia</option>
                            <option value="EG">Egypt</option>
                        </select>
                    </div>
                    <span class="helper-text">You can add more countries after registration</span>
                    <span class="error-message"></span>
                </div>
            `;
        }
        
        container.style.display = 'block';
        
        // Attach validation to new fields
        container.querySelectorAll('.form-input').forEach(input => {
            input.addEventListener('blur', function() {
                validateField(this);
            });
        });
    }
    
    // Password toggles
    document.querySelectorAll('.password-toggle').forEach(toggle => {
        toggle.addEventListener('click', function() {
            const targetId = this.dataset.target;
            const input = document.getElementById(targetId);
            const icon = this.querySelector('use');
            
            if (input.type === 'password') {
                input.type = 'text';
                icon.setAttribute('href', '#icon-eye-slash');
            } else {
                input.type = 'password';
                icon.setAttribute('href', '#icon-eye');
            }
        });
    });
    
    // Password strength checker
    const passwordInput = document.getElementById('password');
    if (passwordInput) {
        passwordInput.addEventListener('input', function() {
            checkPasswordStrength(this.value);
        });
    }
    
    // Real-time validation
    const inputs = form.querySelectorAll('.form-input');
    inputs.forEach(input => {
        input.addEventListener('blur', function() {
            validateField(this);
        });
        
        input.addEventListener('input', function() {
            if (this.classList.contains('error')) {
                validateField(this);
            }
        });
    });
    
    // Navigation buttons
    nextBtn.addEventListener('click', function() {
        if (validateCurrentStep()) {
            if (currentStep < totalSteps) {
                currentStep++;
                updateStepDisplay();
            }
        }
    });
    
    prevBtn.addEventListener('click', function() {
        if (currentStep > 1) {
            currentStep--;
            updateStepDisplay();
        }
    });
    
    // Form submission
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        if (validateCurrentStep()) {
            submitForm();
        }
    });
    
    // Functions
    function updateStepDisplay() {
        // Update form steps
        steps.forEach((step, index) => {
            step.classList.remove('active');
            if (index === currentStep - 1) {
                step.classList.add('active');
            }
        });
        
        // Update progress sidebar
        progressSteps.forEach((step, index) => {
            step.classList.remove('active', 'completed');
            if (index < currentStep - 1) {
                step.classList.add('completed');
                step.querySelector('.step-number').textContent = '';
            } else if (index === currentStep - 1) {
                step.classList.add('active');
                step.querySelector('.step-number').textContent = index + 1;
            } else {
                step.querySelector('.step-number').textContent = index + 1;
            }
        });
        
        // Update progress bar
        const progress = (currentStep / totalSteps) * 100;
        progressFill.style.width = progress + '%';
        
        // Update buttons
        prevBtn.style.display = currentStep === 1 ? 'none' : 'flex';
        nextBtn.style.display = currentStep === totalSteps ? 'none' : 'flex';
        submitBtn.style.display = currentStep === totalSteps ? 'flex' : 'none';
    }
    
    function validateCurrentStep() {
        const currentStepEl = steps[currentStep - 1];
        let isValid = true;
        
        // Step 2 special validation
        if (currentStep === 2) {
            if (!selectedSystem) {
                alert('Veuillez sélectionner votre système éducatif');
                return false;
            }
            
            const systemFields = document.getElementById('systemFields');
            const inputs = systemFields.querySelectorAll('.form-input[required]');
            
            inputs.forEach(input => {
                if (!validateField(input)) {
                    isValid = false;
                }
            });
        } else {
            const inputs = currentStepEl.querySelectorAll('.form-input[required]');
            
            inputs.forEach(input => {
                if (!validateField(input)) {
                    isValid = false;
                }
            });
        }
        
        // Special validation for step 3
        if (currentStep === 3) {
            const termsCheckbox = document.getElementById('terms');
            if (!termsCheckbox.checked) {
                showError(termsCheckbox, 'Vous devez accepter les conditions d\'utilisation');
                isValid = false;
            }
            
            const password = document.getElementById('password').value;
            const confirmPassword = document.getElementById('confirmPassword').value;
            if (password !== confirmPassword) {
                showError(document.getElementById('confirmPassword'), 'Les mots de passe ne correspondent pas');
                isValid = false;
            }
        }
        
        return isValid;
    }
    
    function validateField(input) {
        const value = input.value.trim();
        let isValid = true;
        let errorMessage = '';
        
        if (input.hasAttribute('required') && !value) {
            isValid = false;
            errorMessage = 'Ce champ est obligatoire';
        }
        else if (input.type === 'email' && value) {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(value)) {
                isValid = false;
                errorMessage = 'Adresse email invalide';
            }
        }
        else if (input.id === 'phone' && value) {
            const phoneRegex = /^[\d\s\+\-\(\)]+$/;
            if (!phoneRegex.test(value) || value.length < 8) {
                isValid = false;
                errorMessage = 'Numéro de téléphone invalide';
            }
        }
        else if (input.id === 'password' && value) {
            if (value.length < 8) {
                isValid = false;
                errorMessage = 'Le mot de passe doit contenir au moins 8 caractères';
            }
        }
        
        if (isValid) {
            hideError(input);
            input.classList.remove('error');
            input.classList.add('success');
        } else {
            showError(input, errorMessage);
            input.classList.remove('success');
            input.classList.add('error');
        }
        
        return isValid;
    }
    
    function showError(input, message) {
        const formGroup = input.closest('.form-group') || input.closest('.checkbox-group');
        const errorElement = formGroup.querySelector('.error-message');
        
        if (errorElement) {
            errorElement.textContent = message;
            errorElement.classList.add('active');
        }
    }
    
    function hideError(input) {
        const formGroup = input.closest('.form-group') || input.closest('.checkbox-group');
        const errorElement = formGroup.querySelector('.error-message');
        
        if (errorElement) {
            errorElement.textContent = '';
            errorElement.classList.remove('active');
        }
    }
    
    function checkPasswordStrength(password) {
        const strengthBar = document.querySelector('.strength-fill');
        const strengthText = document.querySelector('.strength-text');
        
        if (!strengthBar || !strengthText) return;
        
        let strength = 0;
        let strengthLabel = '';
        
        if (password.length === 0) {
            strengthBar.className = 'strength-fill';
            strengthText.textContent = '';
            strengthText.className = 'strength-text';
            return;
        }
        
        if (password.length >= 8) strength++;
        if (password.length >= 12) strength++;
        if (/[a-z]/.test(password) && /[A-Z]/.test(password)) strength++;
        if (/\d/.test(password)) strength++;
        if (/[^a-zA-Z0-9]/.test(password)) strength++;
        
        if (strength <= 2) {
            strengthBar.className = 'strength-fill weak';
            strengthText.className = 'strength-text weak';
            strengthLabel = 'Faible';
        } else if (strength <= 4) {
            strengthBar.className = 'strength-fill medium';
            strengthText.className = 'strength-text medium';
            strengthLabel = 'Moyen';
        } else {
            strengthBar.className = 'strength-fill strong';
            strengthText.className = 'strength-text strong';
            strengthLabel = 'Fort';
        }
        
        strengthText.textContent = 'Force du mot de passe : ' + strengthLabel;
    }
    
    function submitForm() {
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<svg class="icon" style="animation: spin 1s linear infinite;"><use href="#icon-check"></use></svg> Création en cours...';
        
        const formData = {
            firstName: document.getElementById('firstName').value,
            lastName: document.getElementById('lastName').value,
            email: document.getElementById('email').value,
            phone: document.getElementById('phone').value,
            dateOfBirth: document.getElementById('dateOfBirth').value,
            country: document.getElementById('country').value,
            city: document.getElementById('city').value,
            educationSystem: selectedSystem,
            currentLevel: document.getElementById('currentLevel').value,
            currentInstitution: document.getElementById('currentInstitution').value,
            studyField: document.getElementById('studyField').value,
            destinationCountry: document.getElementById('destinationCountry').value,
            password: document.getElementById('password').value,
            terms: document.getElementById('terms').checked,
            newsletter: document.getElementById('newsletter').checked
        };
        
        console.log('Form data:', formData);
        
        setTimeout(() => {
            alert('Compte créé avec succès ! Vous allez recevoir un email de confirmation.');
            window.location.href = 'connexion.html';
        }, 1500);
    }
    
    // Social registration
    document.querySelectorAll('.social-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const provider = this.classList.contains('google') ? 'Google' : 'LinkedIn';
            alert(`Connexion avec ${provider} - Fonctionnalité en cours de développement`);
        });
    });
});
