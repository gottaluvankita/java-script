const fs = require('fs');
const path = require('path');
const contents = fs.readFileSync(path.join(__dirname, 'h.txt'), 'utf8');
console.log(contents);
