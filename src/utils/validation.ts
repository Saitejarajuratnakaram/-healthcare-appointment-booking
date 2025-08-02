export interface ValidationResult {
  isValid: boolean;
  message: string;
}

export interface AppointmentFormData {
  patientName: string;
  patientEmail: string;
  appointmentDate: string;
  appointmentTime: string;
}

// Email validation regex
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Phone validation regex (optional)
const PHONE_REGEX = /^[\+]?[1-9][\d]{0,15}$/;

export const validatePatientName = (name: string): ValidationResult => {
  if (!name.trim()) {
    return {
      isValid: false,
      message: 'Patient name is required'
    };
  }

  if (name.trim().length < 2) {
    return {
      isValid: false,
      message: 'Patient name must be at least 2 characters long'
    };
  }

  if (name.trim().length > 50) {
    return {
      isValid: false,
      message: 'Patient name must be less than 50 characters'
    };
  }

  // Check for valid characters (letters, spaces, hyphens, apostrophes, dots for initials)
  const nameRegex = /^[a-zA-Z\s\-'\.]+$/;
  if (!nameRegex.test(name.trim())) {
    return {
      isValid: false,
      message: 'Patient name can only contain letters, spaces, hyphens, apostrophes, and dots for initials'
    };
  }

  return {
    isValid: true,
    message: ''
  };
};

export const validateEmail = (email: string): ValidationResult => {
  if (!email.trim()) {
    return {
      isValid: false,
      message: 'Email address is required'
    };
  }

  if (!EMAIL_REGEX.test(email.trim())) {
    return {
      isValid: false,
      message: 'Please enter a valid email address'
    };
  }

  if (email.trim().length > 100) {
    return {
      isValid: false,
      message: 'Email address is too long'
    };
  }

  return {
    isValid: true,
    message: ''
  };
};

export const validateAppointmentDate = (date: string): ValidationResult => {
  if (!date) {
    return {
      isValid: false,
      message: 'Appointment date is required'
    };
  }

  const selectedDate = new Date(date);
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  if (selectedDate < today) {
    return {
      isValid: false,
      message: 'Appointment date cannot be in the past'
    };
  }

  // Check if date is not more than 6 months in the future
  const sixMonthsFromNow = new Date();
  sixMonthsFromNow.setMonth(sixMonthsFromNow.getMonth() + 6);

  if (selectedDate > sixMonthsFromNow) {
    return {
      isValid: false,
      message: 'Appointment date cannot be more than 6 months in the future'
    };
  }

  return {
    isValid: true,
    message: ''
  };
};

export const validateAppointmentTime = (time: string): ValidationResult => {
  if (!time) {
    return {
      isValid: false,
      message: 'Appointment time is required'
    };
  }

  const [hours, minutes] = time.split(':').map(Number);
  
  if (hours < 8 || hours > 18) {
    return {
      isValid: false,
      message: 'Appointments are only available between 8:00 AM and 6:00 PM'
    };
  }

  return {
    isValid: true,
    message: ''
  };
};

export const validatePhoneNumber = (phone: string): ValidationResult => {
  if (!phone.trim()) {
    return {
      isValid: true, // Phone is optional
      message: ''
    };
  }

  if (!PHONE_REGEX.test(phone.trim())) {
    return {
      isValid: false,
      message: 'Please enter a valid phone number'
    };
  }

  return {
    isValid: true,
    message: ''
  };
};

export const validateAppointmentForm = (formData: AppointmentFormData): Record<string, string> => {
  const errors: Record<string, string> = {};

  // Validate patient name
  const nameValidation = validatePatientName(formData.patientName);
  if (!nameValidation.isValid) {
    errors.patientName = nameValidation.message;
  }

  // Validate email
  const emailValidation = validateEmail(formData.patientEmail);
  if (!emailValidation.isValid) {
    errors.patientEmail = emailValidation.message;
  }

  // Validate appointment date
  const dateValidation = validateAppointmentDate(formData.appointmentDate);
  if (!dateValidation.isValid) {
    errors.appointmentDate = dateValidation.message;
  }

  // Validate appointment time
  const timeValidation = validateAppointmentTime(formData.appointmentTime);
  if (!timeValidation.isValid) {
    errors.appointmentTime = timeValidation.message;
  }

  return errors;
};

export const validateSearchTerm = (searchTerm: string): ValidationResult => {
  if (searchTerm.trim().length > 100) {
    return {
      isValid: false,
      message: 'Search term is too long'
    };
  }

  // Check for potentially harmful characters
  const harmfulChars = /[<>{}]/;
  if (harmfulChars.test(searchTerm)) {
    return {
      isValid: false,
      message: 'Search term contains invalid characters'
    };
  }

  return {
    isValid: true,
    message: ''
  };
};

// Utility function to format validation messages
export const formatValidationMessage = (fieldName: string, message: string): string => {
  return `${fieldName}: ${message}`;
};

// Utility function to check if form is valid
export const isFormValid = (errors: Record<string, string>): boolean => {
  return Object.keys(errors).length === 0;
}; 