const generator = require('generate-password');

function generateRandomPassword() {
  const password = generator.generate({
    length: 12,
    numbers: true,
    symbols: true,
    lowercase: true,
    uppercase: true
  });
  
  console.log('Generated password:', password);
  return password;
}

generateRandomPassword();