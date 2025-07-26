const fs = require('fs');

// Read and console.log data from welcome.txt
try {
  const data = fs.readFileSync('welcome.txt', 'utf8');
  console.log(data);
} catch (err) {
  console.error('Error reading file:', err);
}