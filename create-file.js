const fs = require('fs');

// Create welcome.txt file
fs.writeFileSync('welcome.txt', 'Hello Node');
console.log('welcome.txt created successfully');