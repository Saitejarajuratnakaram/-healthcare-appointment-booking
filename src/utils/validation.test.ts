// Simple validation tests (not using Jest, just for documentation)
import { 
  validatePatientName, 
  validateEmail, 
  validateAppointmentDate, 
  validateAppointmentTime,
  validateSearchTerm 
} from './validation';

// Test cases for validation functions
export const runValidationTests = () => {
  console.log('Running validation tests...');

  // Test patient name validation
  console.log('Patient Name Tests:');
  console.log('Empty name:', validatePatientName('').isValid); // Should be false
  console.log('Valid name:', validatePatientName('John Doe').isValid); // Should be true
  console.log('Short name:', validatePatientName('A').isValid); // Should be false
  console.log('Invalid chars:', validatePatientName('John123').isValid); // Should be false

  // Test email validation
  console.log('\nEmail Tests:');
  console.log('Empty email:', validateEmail('').isValid); // Should be false
  console.log('Valid email:', validateEmail('john@example.com').isValid); // Should be true
  console.log('Invalid email:', validateEmail('invalid-email').isValid); // Should be false

  // Test appointment date validation
  console.log('\nAppointment Date Tests:');
  const today = new Date().toISOString().split('T')[0];
  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  const yesterdayStr = yesterday.toISOString().split('T')[0];
  
  console.log('Today:', validateAppointmentDate(today).isValid); // Should be true
  console.log('Yesterday:', validateAppointmentDate(yesterdayStr).isValid); // Should be false
  console.log('Empty date:', validateAppointmentDate('').isValid); // Should be false

  // Test appointment time validation
  console.log('\nAppointment Time Tests:');
  console.log('Valid time (9 AM):', validateAppointmentTime('09:00').isValid); // Should be true
  console.log('Valid time (5 PM):', validateAppointmentTime('17:00').isValid); // Should be true
  console.log('Invalid time (7 AM):', validateAppointmentTime('07:00').isValid); // Should be false
  console.log('Invalid time (7 PM):', validateAppointmentTime('19:00').isValid); // Should be false

  // Test search term validation
  console.log('\nSearch Term Tests:');
  console.log('Valid search:', validateSearchTerm('cardiologist').isValid); // Should be true
  console.log('Empty search:', validateSearchTerm('').isValid); // Should be true
  console.log('Invalid chars:', validateSearchTerm('search<script>').isValid); // Should be false

  console.log('\nValidation tests completed!');
};

// Export for manual testing if needed
export default runValidationTests; 