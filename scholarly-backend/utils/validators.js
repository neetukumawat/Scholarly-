const validateEmail = (email) => {
  const re = /^\S+@\S+\.\S+$/;
  return re.test(String(email).toLowerCase());
};

const validatePassword = (password) => {
  const errors = [];
  // For development, only check minimum length
  if (!password || password.length < 6) {
    errors.push('Password must be at least 6 characters long');
  }
  
  return errors;
};

const validateSignup = ({ fullName, email, password, confirmPassword }) => {
  const errors = {};

  if (!fullName || fullName.trim().length < 2) {
    errors.fullName = 'Full name must be at least 2 characters';
  }

  if (!email || !validateEmail(email)) {
    errors.email = 'Please provide a valid email address';
  }

  const passwordErrors = validatePassword(password);
  if (passwordErrors.length > 0) {
    errors.password = passwordErrors[0];
  }

  if (password !== confirmPassword) {
    errors.confirmPassword = 'Passwords do not match';
  }

  return { isValid: Object.keys(errors).length === 0, errors };
};

const validateSignin = ({ email, password }) => {
  const errors = {};

  if (!email || !validateEmail(email)) {
    errors.email = 'Please provide a valid email address';
  }

  if (!password) {
    errors.password = 'Password is required';
  }

  return { isValid: Object.keys(errors).length === 0, errors };
};

module.exports = { validateSignup, validateSignin, validateEmail, validatePassword };
