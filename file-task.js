const fs = require('fs');

// Create welcome.txt
fs.writeFileSync('welcome.txt', 'Hello Node');

// Read welcome.txt
const data = fs.readFileSync('welcome.txt', 'utf-8');
console.log(data);
