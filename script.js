// Checks if the email looks valid (something@domain.com)
// Prevents empty text or missing @
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Enforces a strong password:
// - Minimum 8 characters
// - At least one uppercase letter
// - At least one number
// Helps avoid weak passwords
const passwordRegex = /^(?=.*[A-Z])(?=.*\d).{8,}$/;

// Utility function to show error
function showError(input, message) {
  const error = input.nextElementSibling;
  error.innerText = message;
}

// Utility function to clear error
function clearError(input) {
  input.nextElementSibling.innerText = '';
}

// Handle login form submission
// Validates user input and checks credentials against stored signup data
document.getElementById('loginForm')?.addEventListener('submit', function (e) {
  e.preventDefault(); // Stop page reload on form submit

  // Get input fields
  const email = document.getElementById('loginEmail');
  const password = document.getElementById('loginPassword');

  let isValid = true; // Tracks overall form validity

  // Validate email format
  if (!emailRegex.test(email.value)) {
    showError(email, 'Invalid email address');
    isValid = false;
  } else {
    clearError(email);
  }

  // Basic password length check
  if (password.value.length < 8) {
    showError(password, 'Password must be at least 8 characters');
    isValid = false;
  } else {
    clearError(password);
  }

  // Stop login attempt if validation fails
  if (!isValid) return;

  // Convert stored JSON string back into an object
  // so we can access user properties like email and password
  const storedUser = JSON.parse(localStorage.getItem('user'));

  // If no user exists, force signup first
  if (!storedUser) {
    alert('No user found. Please signup first.');
    return;
  }
  
  // Credential logic is here
 
  const isEmailMatch = email.value === storedUser.email;
  const isPasswordMatch = password.value === storedUser.password;

  if (!isEmailMatch && !isPasswordMatch) {
    // Both email and password are incorrect
    showError(email, 'Email not registered');
    showError(password, 'Incorrect password');
  } else if (!isEmailMatch) {
    // Only email is incorrect
    showError(email, 'Email not registered');
    clearError(password);
  } else if (!isPasswordMatch) {
    // Email is correct but password is incorrect
    clearError(email);
    showError(password, 'Incorrect password');
  } else {
    // Both email and password are correct
    clearError(email);
    clearError(password);
    alert('Login successful');
  }
});

// SIGNUP VALIDATION
document.getElementById('signupForm')?.addEventListener('submit', function (e) {
  e.preventDefault();

  const name = document.getElementById('name');
  const email = document.getElementById('email');
  const password = document.getElementById('password');

  let isValid = true;

  if (name.value.length < 3) {
    showError(name, 'Name must be at least 3 characters');
    isValid = false;
  } else clearError(name);

  if (!emailRegex.test(email.value)) {
    showError(email, 'Invalid email format');
    isValid = false;
  } else clearError(email);

  if (!passwordRegex.test(password.value)) {
    showError(password, 'Password must be 8 chars, include uppercase & number');
    isValid = false;
  } else clearError(password);

  if (isValid) {
    // Store user data (mock backend)
    const user = {
      name: name.value,
      email: email.value,
      password: password.value,
    };

    // Save user details in localStorage so login can verify credentials later (mock auth)
    // Convert user object into a string before storing it,
    localStorage.setItem('user', JSON.stringify(user));

    alert('Signup successful. You can now login.');
    window.location.href = 'index.html';
  }
});
